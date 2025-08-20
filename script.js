// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault()
    const target = document.querySelector(this.getAttribute("href"))
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  })
})

// Navbar background change on scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar")
  if (window.scrollY > 50) {
    navbar.classList.add("navbar-scrolled")
  } else {
    navbar.classList.remove("navbar-scrolled")
  }
})

// Form submissions
document.getElementById("fiscalForm").addEventListener("submit", function (e) {
  e.preventDefault()
  showAlert("¡Gracias por tu interés en ser fiscal! Te contactaremos pronto.", "success")
  this.reset()
})

document.getElementById("afiliacionForm").addEventListener("submit", function (e) {
  e.preventDefault()
  showAlert("¡Bienvenido al movimiento! Tu afiliación ha sido registrada.", "success")
  this.reset()
})

document.getElementById("denunciaForm").addEventListener("submit", function (e) {
  e.preventDefault()
  showAlert("Tu denuncia ha sido recibida. La analizaremos con total confidencialidad.", "success")
  this.reset()
})

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault()
  showAlert("¡Mensaje enviado! Te responderemos a la brevedad.", "success")
  this.reset()
})

// Alert function
function showAlert(message, type) {
  const alertDiv = document.createElement("div")
  alertDiv.className = `alert alert-${type} alert-dismissible fade show position-fixed`
  alertDiv.style.cssText = "top: 100px; right: 20px; z-index: 9999; min-width: 300px;"
  alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `
  document.body.appendChild(alertDiv)

  setTimeout(() => {
    alertDiv.remove()
  }, 5000)
}

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1"
      entry.target.style.transform = "translateY(0)"
    }
  })
}, observerOptions)

// Observe all cards
document.querySelectorAll(".card").forEach((card) => {
  card.style.opacity = "0"
  card.style.transform = "translateY(30px)"
  card.style.transition = "opacity 0.6s ease, transform 0.6s ease"
  observer.observe(card)
})

// Counter animation for statistics (if needed)
function animateCounter(element, target, duration = 2000) {
  let start = 0
  const increment = target / (duration / 16)

  const timer = setInterval(() => {
    start += increment
    element.textContent = Math.floor(start)

    if (start >= target) {
      element.textContent = target
      clearInterval(timer)
    }
  }, 16)
}

// Mobile menu close on link click
document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const navbarCollapse = document.querySelector(".navbar-collapse")
    if (navbarCollapse.classList.contains("show")) {
      const bsCollapse = window.bootstrap.Collapse(navbarCollapse)
      bsCollapse.hide()
    }
  })
})

// Preloader (optional)
window.addEventListener("load", () => {
  document.body.classList.add("loaded")
})

// Social media sharing functions
function shareOnFacebook(url, text) {
  const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`
  window.open(shareUrl, "_blank", "width=600,height=400")
}

function shareOnTwitter(url, text) {
  const shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`
  window.open(shareUrl, "_blank", "width=600,height=400")
}

function shareOnWhatsApp(text) {
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(text)}`
  window.open(shareUrl, "_blank")
}

// Add share buttons functionality if needed
document.addEventListener("DOMContentLoaded", () => {
  // Initialize tooltips if using Bootstrap tooltips
  var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'))
  var tooltipList = tooltipTriggerList.map((tooltipTriggerEl) => new window.bootstrap.Tooltip(tooltipTriggerEl))
})
