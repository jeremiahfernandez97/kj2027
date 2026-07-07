document.addEventListener('DOMContentLoaded', function () {
    var welcome_section = document.querySelector('.welcome-section');
    var welcome_wrapper = welcome_section.querySelector('.welcome-wrapper');
    var welcome_wrapper_observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            welcome_wrapper.classList.add('active');
        } else {
            welcome_wrapper.classList.remove('active');
        }
        });
    }, {
        threshold: 0.4
    });
    welcome_wrapper_observer.observe(welcome_section);

    var animated_section_1 = document.querySelector('.animated-section-1');
    var animated_wrapper_1 = animated_section_1.querySelector('.animated-wrapper-1');
    var animated_section_1_observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            animated_wrapper_1.classList.add('active');
        } else {
            animated_wrapper_1.classList.remove('active');
        }
        });
    }, {
        threshold: 0.4
    });
    animated_section_1_observer.observe(animated_section_1);
});