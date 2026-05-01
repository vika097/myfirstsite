const title = document.getElementById('title');
const mybtn = document.getElementById('mybtn');
mybtn.addEventListener('click', function() { 
  title.textContent = 'JS працює! 🎉'; 
  title.style.color = 'teal';
   mybtn.textContent = 'Натиснуто ✓'; 
  mybtn.style.background = 'teal';   
mybtn.style.color = 'white'; });