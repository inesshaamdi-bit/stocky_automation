const LoginObject = {
    url: 'https://mystocky.uksouth.cloudapp.azure.com/auth',
    loginCard: 'div[data-testid="login-card-wrapper"]',
    IdentifierInput: 'input[data-testid="input-identifier"]',
    PasswordInput: 'p-password[data-testid="input-password"]',
    SubmitBtn: 'p-button[data-testid="btn-submit"]',
    RemembermeChk: 'p-checkbox[data-testid="checkbox-remember-me"]',
    ForgotPWD: 'span[data-testid="link-forgot-password"]',
    DashboardHeader: 'employee-default',
    ErrorMessage:'div[data-testid="login-card"]',
};


module.exports = LoginObject;

