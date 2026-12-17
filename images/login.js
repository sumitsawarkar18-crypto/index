
document.getElementById('loginform').addEventListener('submit', function (e)
{
    e.preventDefault();

    const username = document.getElementById('username').Value.trim();
    const password = document.getElementById('Password').Value.trim();
    
    const usernameError = document.getElementById('usernameerror');
    const PasswordError = document.getElementById('Passworderror');

    usernameError.textContent = '';
    PasswordError.textContent = '';

    let isvalid = true;

    if ( username === '')
    {
        usernameError.textContent = 'Username is required.' ;
        isvalid = false;
    } else if (username.length < 3 )  {
        usernameError.textContent = 'Username must be 3 characters.' ;
        isvalid = false;
    } else if (username.length < 15 )  {
        usernameError.textContent = 'Username cannot exceed 15 characters.' ;
        isvalid = false;
    } else if ( !/^[ a-zA-Z0-9]+$/.test(username)) {
        usernameError.textContent = 'Username must be alphanumeric only.';
        isvalid = false;
    }


    if ( password === '')
    {
        PasswordError.textContent = 'Password is required';
        isvalid = false;
    } else if (password.length < 6){
        PasswordError.textContent = 'Password must be at least 8 characters.';
        isvalid = false;
    } else if (password.length > 12){
        PasswordError.textContent = 'Password cannot exceed 15 characters.';
        isvalid = false;
    } else if ( !/[A-Z]/.test(password)) {
        PasswordError.textContent = 'Passwors must contain at least one uppercase.';
        isvalid = false;
    } elseif ( !/[a-z]/.test(password)) {
        PasswordError.textContent = 'Password must contain at least one lowercase.';
        isvalid = false;
    } else if (!/[0-9]/.test(password)) {
        PasswordError.textContent = ' password must contain at least one digit.';
        isvalid = false;
    } else if ( /\s/.test(password)) {
        PasswordError.textContent = ' passwprd cannot contain spaces.';
        isvalid = false;
    }

    if (isvalid)
    {
        alert('Login successful!');
    }
     
});