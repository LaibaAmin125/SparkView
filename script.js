document.addEventListener('DOMContentLoaded', () => {
    const modeToggleButton = document.getElementById('modeToggle');
    const body = document.body;

    const savedMode = localStorage.getItem('mode');
    if (savedMode === 'dark') {
        body.classList.add('dark-mode');
        modeToggleButton.textContent = 'Light Mode';
    } else {
        modeToggleButton.textContent = 'Dark Mode';
    }

    modeToggleButton.addEventListener('click', () => {
        body.classList.toggle('dark-mode');

        if (body.classList.contains('dark-mode')) {
            modeToggleButton.textContent = 'Light Mode';
            localStorage.setItem('mode', 'dark'); 
        } else {
            modeToggleButton.textContent = 'Dark Mode';
            localStorage.setItem('mode', 'light'); 
        }
    });
});
document.addEventListener('DOMContentLoaded', function () {
    const searchIcon = document.getElementById('searchIcon');
    const searchBar = document.getElementById('searchBar');

    searchIcon.addEventListener('click', function () {
        if (searchBar.style.display === 'none' || searchBar.style.display === '') {
            searchBar.style.display = 'flex'; 
            searchBar.querySelector('input').focus(); 
        } else {
            searchBar.style.display = 'none';
        }
    });

    document.addEventListener('click', function (event) {
        if (searchContainer.contains(event.target) && searchBar.style.display === 'flex') {
            searchBar.style.display = 'none';
        }
    });
});
document.querySelector('.animated-btn').addEventListener('click', () => {
});
document.addEventListener('DOMContentLoaded', () => {
    const skillBars = document.querySelectorAll('.skill-bar');

    const animateSkillBars = () => {
        skillBars.forEach(bar => {
            const percentage = bar.getAttribute('data-percentage');
            bar.style.width = percentage + '%';
        });
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const percentage = bar.getAttribute('data-percentage');
                bar.style.width = percentage + '%';
                observer.unobserve(bar);
            }
        });
    }, {
        threshold: 0.5
    });

    skillBars.forEach(bar => {
        observer.observe(bar);
    });
});
// ..........review.................
var slides = document.querySelectorAll(".slide");
var count = 0;
slides.forEach((s,i) =>{
    s.style.left = `${i*100}%`
});

function next(){
    count++;
    if(count === slides.length){
        count = 0
    }
    myCode();
}
function myCode(){
    slides.forEach((img) =>{
        img.style.transform = `translateX(-${count * 100}%)`
    });
}
function prev(){
    count--;
    if (count === slides.length){
        count = 0
    }
    myCode();
}
function myCode(){
    slides.forEach((img) =>{
        img.style.transform = `translateX(-${count * 100}%)`
    });
}