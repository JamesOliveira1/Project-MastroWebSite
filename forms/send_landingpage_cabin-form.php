<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Inclui os arquivos do PHPMailer
require '../phpmailer/src/Exception.php';
require '../phpmailer/src/PHPMailer.php';
require '../phpmailer/src/SMTP.php';
// Loader de variáveis de ambiente/arquivo seguro
require __DIR__ . '/config/env2.php';

$response = array('success' => false);

function write_cabin_log(array $data): void
{
    $dir = __DIR__ . '/../logs';
    if (!is_dir($dir)) {
        @mkdir($dir, 0755, true);
    }

    $data['time'] = $data['time'] ?? date('c');
    @file_put_contents(
        $dir . '/send_landingpage_cabin.log',
        '[' . date('Y-m-d H:i:s') . '] ' . json_encode($data, JSON_UNESCAPED_UNICODE) . PHP_EOL,
        FILE_APPEND
    );
}

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $full_name = $_POST['full_name'] ?? '';
    $phone = preg_replace('/\D+/', '', (string) ($_POST['phone'] ?? ''));
    $email = $_POST['email'] ?? '';
    $subject = $_POST['subject'] ?? 'Interesse na Titan Cabin';
    $message = $_POST['message'] ?? '';
    $engine = $_POST['engine'] ?? 'Não informado';
    $optionals = $_POST['optionals'] ?? 'Nenhum selecionado';
    $recaptchaToken = $_POST['g-recaptcha-response'] ?? ($_POST['recaptchaToken'] ?? '');
    $remoteIp = $_SERVER['REMOTE_ADDR'] ?? null;

    // Sanitiza e valida e-mail
    $email = filter_var($email, FILTER_SANITIZE_EMAIL);
    $validEmail = filter_var($email, FILTER_VALIDATE_EMAIL);
    if (!$validEmail) {
        write_cabin_log([
            'status' => 'invalid_email',
            'ip' => $remoteIp,
            'email' => $email,
            'phone_length' => strlen($phone),
        ]);
        $response['error'] = 'E-mail inválido. Por favor, verifique e tente novamente.';
        header('Content-Type: application/json');
        echo json_encode($response);
        exit;
    }

    // Verifica o reCAPTCHA v3 com fallback para stream e logging de diagnostico.
    $secretKey = env('RECAPTCHA_SECRET');
    $recaptchaMinScore = (float) env('RECAPTCHA_MIN_SCORE', 0.5);
    $recaptchaData = ['success' => false, 'score' => 0];
    $verifyResponse = false;
    $verifyTransport = null;
    $curlError = null;
    $jsonError = null;

    if ($secretKey && $recaptchaToken) {
        $post = [
            'secret' => $secretKey,
            'response' => $recaptchaToken,
            'remoteip' => $remoteIp,
        ];

        if (function_exists('curl_init')) {
            $ch = curl_init('https://www.google.com/recaptcha/api/siteverify');
            curl_setopt_array($ch, [
                CURLOPT_RETURNTRANSFER => true,
                CURLOPT_TIMEOUT => 10,
                CURLOPT_POST => true,
                CURLOPT_POSTFIELDS => http_build_query($post),
            ]);
            $verifyResponse = curl_exec($ch);
            if ($verifyResponse !== false) {
                $verifyTransport = 'curl';
            } else {
                $curlError = curl_error($ch) ?: null;
            }
            curl_close($ch);
        }

        if ($verifyResponse === false) {
            $context = stream_context_create([
                'http' => [
                    'method' => 'POST',
                    'header' => 'Content-Type: application/x-www-form-urlencoded',
                    'content' => http_build_query($post),
                    'timeout' => 10,
                ],
            ]);
            $verifyResponse = @file_get_contents('https://www.google.com/recaptcha/api/siteverify', false, $context);
            if ($verifyResponse !== false) {
                $verifyTransport = 'stream';
            }
        }

        if ($verifyResponse !== false) {
            $decoded = json_decode($verifyResponse, true);
            if (is_array($decoded)) {
                $recaptchaData = $decoded;
            } else {
                $jsonError = json_last_error_msg();
            }
        }
    } else {
        write_cabin_log([
            'status' => 'recaptcha_misconfig',
            'ip' => $remoteIp,
            'has_secret' => (bool) $secretKey,
            'has_token' => (bool) $recaptchaToken,
            'phone_length' => strlen($phone),
        ]);
    }

    if (empty($recaptchaData['success']) || ($recaptchaData['score'] ?? 0) < $recaptchaMinScore) {
        write_cabin_log([
            'status' => 'recaptcha_failed',
            'ip' => $remoteIp,
            'name' => $full_name,
            'email' => $email,
            'phone' => $phone,
            'phone_length' => strlen($phone),
            'has_token' => (bool) $recaptchaToken,
            'verify_transport' => $verifyTransport,
            'curl_error' => $curlError,
            'json_error' => $jsonError,
            'success' => $recaptchaData['success'] ?? null,
            'score' => $recaptchaData['score'] ?? null,
            'action' => $recaptchaData['action'] ?? null,
            'hostname' => $recaptchaData['hostname'] ?? null,
            'error-codes' => $recaptchaData['error-codes'] ?? null,
        ]);
        $response['error'] = 'Falha na validação de segurança. Tente novamente.';
        header('Content-Type: application/json');
        echo json_encode($response);
        exit;
    }

    // Configuração do PHPMailer
    $mail = new PHPMailer(true);

    try {
        $mail->isSMTP();
        $mail->Host = env('SMTP_HOST', 'smtp.gmail.com');
        $mail->SMTPAuth = true;
        $mail->Username = env('SMTP_USER');
        $mail->Password = env('SMTP_PASS');
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port = (int) env('SMTP_PORT', 587);

        $mail->CharSet = 'UTF-8'; // Define a codificação para UTF-8
        $mail->Encoding = 'base64'; // Garante que o conteúdo seja codificado corretamente
        $mail->Timeout = 15;
        $mail->SMTPKeepAlive = false;
        $mail->XMailer = '';

        $fromEmail = env('SMTP_FROM_EMAIL', env('SMTP_USER'));
        $fromName = env('SMTP_FROM_NAME', "Contato Mastro D'Ascia");
        $toEmail = env('SMTP_TO_EMAIL', $fromEmail);
        $toName = env('SMTP_TO_NAME', $fromName);

        if (!$fromEmail || !$mail->Username || !$mail->Password) {
            throw new Exception('Configuração de e-mail ausente.');
        }

        $mail->setFrom($fromEmail, $fromName);
        $mail->addAddress($toEmail, $toName); // Envia para o próprio e-mail
        if ($validEmail) {
            $mail->addReplyTo($email, $full_name ?: $email);
        }

        $mail->isHTML(true);
        $mail->Subject = 'Landing Page: Titan Cabin - ' . $full_name;
        $mail->Body = "
            <h2 style='color: #003366;'>Nova solicitação de contato recebida!</h2>
            <p><strong>Origem:</strong> Formulário de contato da Landing Page Titan Cabin</p>
            <hr>
            <p><strong>Nome:</strong> " . htmlspecialchars($full_name, ENT_QUOTES, 'UTF-8') . "</p>
            <p><strong>Telefone:</strong> " . htmlspecialchars($phone, ENT_QUOTES, 'UTF-8') . "</p>
            <p><strong>E-mail:</strong> " . htmlspecialchars($email, ENT_QUOTES, 'UTF-8') . "</p>
            <hr>
            <p><strong>Configuração Escolhida (Cabin):</strong></p>
            <p><strong>Motorização:</strong> " . htmlspecialchars($engine, ENT_QUOTES, 'UTF-8') . "</p>
            <p><strong>Opcionais:</strong> " . htmlspecialchars($optionals, ENT_QUOTES, 'UTF-8') . "</p>
            <hr>
            <p><strong>Mensagem Adicional:</strong></p>
            <p>" . nl2br(htmlspecialchars($message, ENT_QUOTES, 'UTF-8')) . "</p>
        ";
        $mail->AltBody = "Dados recebidos do formulário: Titan Cabin\n\n" .
            "Nome: " . $full_name . "\n" .
            "Telefone: " . $phone . "\n" .
            "E-mail: " . $email . "\n\n" .
            "Motorização: " . $engine . "\n" .
            "Opcionais Selecionados: " . $optionals . "\n\n" .
            "Mensagem: " . $message;

        $mail->send();
        $response['success'] = true;
        write_cabin_log([
            'status' => 'success',
            'ip' => $remoteIp,
            'name' => $full_name,
            'email' => $email,
            'phone' => $phone,
            'phone_length' => strlen($phone),
            'subject' => $subject,
            'engine' => $engine,
            'optionals' => $optionals,
        ]);
    } catch (Exception $e) {
        $response['error'] = "Algo deu errado... Tente novamente mais tarde ou entre em contato pelo <a href=\"https://api.whatsapp.com/send?phone=5548991466864&text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20gostaria%20de%20um%20or%C3%A7amento;\" target=\"_blank\">Whatsapp.</a>";
        write_cabin_log([
            'status' => 'error',
            'ip' => $remoteIp,
            'name' => $full_name,
            'email' => $email,
            'phone' => $phone,
            'phone_length' => strlen($phone),
            'error' => $e->getMessage(),
            'mailer' => isset($mail) ? $mail->ErrorInfo : null,
        ]);
    }
} else {
    $response['error'] = 'Método de requisição inválido';
}

header('Content-Type: application/json');
echo json_encode($response);
?>
