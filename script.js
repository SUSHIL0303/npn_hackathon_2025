document.addEventListener('DOMContentLoaded', () => {
  const days = document.querySelectorAll('.days-nav li');
  const mobileDays = document.querySelectorAll('.mobile-days-nav li');
  const headlineDate = document.getElementById('headline-date');
  const mainContent = document.getElementById('main-content');
  const scrollbarProgress = document.getElementById('scrollbar-progress');

  const dateMap = {
    1: 'AUG 21',
    2: 'AUG 22',
    3: 'AUG 23',
    4: 'AUG 24',
    5: 'AUG 25',
    6: 'AUG 26',
    7: 'AUG 27',
    8: 'AUG 28',
  };

  let scrollLock = false; // prevent repeated activateDay

  // Activate a specific day
  function activateDay(dayNum, scroll = true) {
    scrollLock = true;

    // Update left nav
    days.forEach(d => d.classList.remove('active'));
    document.querySelector(`.days-nav li[data-day="${dayNum}"]`)?.classList.add('active');

    // Update mobile nav
    mobileDays.forEach(d => d.classList.remove('active'));
    document.querySelector(`.mobile-days-nav li[data-day="${dayNum}"]`)?.classList.add('active');

    // Update headline
    headlineDate.textContent = dateMap[dayNum];

    if (scroll) {
      const targetDiv = document.getElementById('day-' + dayNum);
      if (targetDiv) {
        targetDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Release lock after scroll
        const releaseLock = () => {
          scrollLock = false;
          mainContent.removeEventListener('scroll', releaseLock);
        };
        mainContent.addEventListener('scroll', releaseLock);
      } else {
        scrollLock = false;
      }
    } else {
      scrollLock = false;
    }
  }

  // Click events for nav items
  [...days, ...mobileDays].forEach(day => {
    day.addEventListener('click', () => activateDay(day.dataset.day));
  });

  // Force DAY 1 activation after full page load
  window.addEventListener('load', () => {
    activateDay(1, false);
  });

  // IntersectionObserver for scroll syncing
  const options = { root: mainContent, rootMargin: '0px', threshold: 0.1 }; // lower threshold
  const dayDivs = document.querySelectorAll('.main-content > div');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !scrollLock) {
        const dayNumMatch = entry.target.id.match(/\d+/); // extract numeric day
        if (dayNumMatch) {
          activateDay(dayNumMatch[0], false);
        }
      }
    });
  }, options);

  dayDivs.forEach(div => observer.observe(div));

  // Top scrollbar update
  mainContent.addEventListener('scroll', () => {
    const scrollTop = mainContent.scrollTop;
    const scrollHeight = mainContent.scrollHeight - mainContent.clientHeight;
    const scrolled = (scrollTop / scrollHeight) * 100;
    scrollbarProgress.style.width = scrolled + '%';
  });

  // Force scroll to top on refresh
  window.onbeforeunload = () => {
    window.scrollTo(0, 0);
    history.replaceState(null, null, 'timeline.html');
  };
});

// Toggle table visibility
function toggleTable() {
  const wrapper = document.getElementById("hiddenTable");
  const btn = document.querySelector(".toggle-btn");
  if (wrapper.style.maxHeight) {
    wrapper.style.maxHeight = null;
    btn.textContent = "Show Table";
  } else {
    wrapper.style.maxHeight = wrapper.scrollHeight + "px";
    btn.textContent = "Hide Table";
  }
}

// Get all gallery containers
const galleries = document.querySelectorAll('.gallery-container');

galleries.forEach(gallery => {
  const btn = gallery.querySelector('.toggle-button');
  const screenshots = gallery.querySelector('.screenshots');

  btn.addEventListener('click', () => {
    screenshots.classList.toggle('active');
    btn.textContent = screenshots.classList.contains('active') 
      ? 'Hide Screenshots' 
      : 'Show Screenshots';
  });
});

const csvImages = document.querySelectorAll('.csv-img');
const container = document.querySelector('.dataset-details');

csvImages.forEach(img => {
  img.addEventListener('click', () => {
    const targetDiv = document.getElementById(img.id + '-div');
    if(targetDiv){
      // Scroll the right container to the target div
      container.scrollTo({
        top: targetDiv.offsetTop - container.offsetTop,
        behavior: 'smooth'
      });
    }
  });
});
