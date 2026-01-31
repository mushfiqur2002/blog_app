const emailTemplate = (user: any, url: any) => {
    return `
    <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Email Verification</title>
    <style>
        /* Reset and base styles */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
            line-height: 1.6;
            color: #333;
            background-color: #f4f4f4;
            padding: 20px;
        }
        
        .email-container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 10px;
            overflow: hidden;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        
        .email-header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 30px 20px;
            text-align: center;
        }
        
        .email-header h1 {
            font-size: 28px;
            margin-bottom: 10px;
            font-weight: 600;
        }
        
        .email-header p {
            opacity: 0.9;
            font-size: 16px;
        }
        
        .email-body {
            padding: 40px 30px;
        }
        
        .greeting {
            font-size: 18px;
            margin-bottom: 20px;
            color: #555;
        }
        
        .message {
            margin-bottom: 30px;
            color: #666;
            font-size: 16px;
        }
        
        .verification-button {
            display: inline-block;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            text-decoration: none;
            padding: 15px 40px;
            border-radius: 50px;
            font-weight: 600;
            font-size: 16px;
            text-align: center;
            margin: 20px 0;
            transition: transform 0.2s, box-shadow 0.2s;
        }
        
        .verification-button:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 12px rgba(102, 126, 234, 0.3);
        }
        
        .alternate-link {
            margin-top: 20px;
            font-size: 14px;
            color: #777;
        }
        
        .alternate-link a {
            color: #667eea;
            word-break: break-all;
            text-decoration: none;
        }
        
        .alternate-link a:hover {
            text-decoration: underline;
        }
        
        .email-footer {
            background-color: #f8f9fa;
            padding: 25px 30px;
            text-align: center;
            border-top: 1px solid #eee;
            color: #888;
            font-size: 14px;
        }
        
        .email-footer p {
            margin-bottom: 10px;
        }
        
        .divider {
            height: 1px;
            background-color: #eee;
            margin: 30px 0;
        }
        
        @media (max-width: 600px) {
            .email-body {
                padding: 30px 20px;
            }
            
            .verification-button {
                padding: 14px 30px;
                font-size: 15px;
                display: block;
                margin: 25px 0;
            }
            
            .email-header {
                padding: 25px 15px;
            }
            
            .email-header h1 {
                font-size: 24px;
            }
        }
    </style>
</head>
<body>
    <div class="email-container">
        <!-- Header Section -->
        <div class="email-header">
            <h1>Verify Your Email</h1>
            <p>Complete your registration in just one click</p>
        </div>
        
        <!-- Body Section -->
        <div class="email-body">
            <p class="greeting">Hello <strong>${user.name}</strong>,</p>
            
            <p class="message">
                Thank you for registering with us! To complete your registration and start using your account, 
                please verify your email address by clicking the button below:
            </p>
            
            <!-- Verification Button -->
            <div style="text-align: center;">
                <a href="${url}" class="verification-button">
                    Verify Email Address
                </a>
            </div>
            
            <!-- Alternative Link -->
            <div class="alternate-link">
                <p>If the button doesn't work, you can also copy and paste this link into your browser:</p>
                <a href="${url}">${url}</a>
            </div>
            
            <div class="divider"></div>
            
            <p class="message">
                This verification link will expire in 24 hours. If you didn't create an account with us, 
                please ignore this email.
            </p>
            
            <p class="message">
                If you have any questions, feel free to contact our support team.
            </p>
        </div>
        
        <!-- Footer Section -->
        <div class="email-footer">
            <p>&copy; ${new Date().getFullYear()} Your Company Name. All rights reserved.</p>
            <p>This is an automated message, please do not reply to this email.</p>
            <p>Your privacy is important to us. View our <a href="#" style="color: #667eea; text-decoration: none;">Privacy Policy</a></p>
        </div>
    </div>
</body>
</html>`
}


export default emailTemplate