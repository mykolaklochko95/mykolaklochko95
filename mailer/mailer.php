<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require 'vendor/autoload.php'; // Path to PHPMailer autoload

// ---- 1. Validate Incoming Request ----
// Example: allow only requests from a specific domain or IP
