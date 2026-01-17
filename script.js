document.addEventListener (
    'DOMContentLoaded', () =>
window.onload = function() {
    const urlParams = new
    URLSearchParams(window.location.search);
    const success =urlParams.get('success');

    if (success ==="1") {
        createToast("Login Successfull!");
    }
});

function createToast(message) {
    const msg = document.createElement('div');
    msg.textContent = message;
}
Object.assign(msg.style, {
    position: 'fixed',
    top: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: '#4bb543',
    color: 'white',
    padding: '12px 25px',
    borderRadius: '8px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
    fontFamily: 'Arial, sans-serif',
    fontSize: '15px',
    zIndex: '1000',
    opacity: '0',
    transition: 'opacity 0.5s ease',
});

document.body.appendChild(msg);

setTimeout(()=> {
    msg.style.opacity = '1';
}, 100);

setTimeout(()=> {
    msg.style.opacity = '0';
    setTimeout(() => {
        msg.remove()
        window.history.replaceState({},
            document.title, window.location.pathname);
        
        },500);
    },3000);

