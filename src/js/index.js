import Swiper from 'swiper'
import { Pagination } from 'swiper/modules'
import 'swiper/css/bundle'
import '../scss/style.scss'

const MOBILE_QUERY = '(max-width: 767px)'

function createMobileSwiper(selector, options) {
  const container = document.querySelector(selector)
  let instance = null

  function update() {
    if (!container) return
    if (window.matchMedia(MOBILE_QUERY).matches) {
      if (!instance) {
        instance = new Swiper(selector, {
          modules: [Pagination],
          direction: 'horizontal',
          loop: false,
          slidesPerView: 'auto',
          slidesPerGroup: 1,
          watchOverflow: false,
          ...options
        })
      } else {
        instance.update()
      }
    } else if (instance) {
      instance.destroy(true, true)
      instance = null
      container.querySelector('.swiper-wrapper')?.removeAttribute('style')
      container
        .querySelectorAll('.swiper-slide')
        .forEach((slide) => slide.removeAttribute('style'))
    }
  }
  update()
  window.addEventListener('resize', update)

  return update
}

const updateBrands = createMobileSwiper('.brands__swiper', {
  spaceBetween: 15,
  pagination: {
    el: '.brands__pagination',
    clickable: true
  }
})
createMobileSwiper('.information-swiper', {
  spaceBetween: 16,
  pagination: {
    el: '.information-pagination',
    clickable: true
  }
})
createMobileSwiper('.services-swiper', {
  spaceBetween: 16,
  pagination: {
    el: '.services-pagination',
    clickable: true
  }
})

const brands = document.querySelector('.brands')
const showButton = document.querySelector('.brands__button--start')
const hideButton = document.querySelector('.brands__button--end')

if (showButton && hideButton) {
  showButton.addEventListener('click', function () {
    brands.classList.add('brands--expanded')
    updateBrands()
  })

  hideButton.addEventListener('click', function () {
    brands.classList.remove('brands--expanded')
    updateBrands()
  })
}

const brands_tablet = document.querySelector('.brands')
const showButton_tablet = document.querySelector('.brands__button--start')
const hideButton_tablet = document.querySelector('.brands__button--end')

if (showButton_tablet && hideButton_tablet) {
  showButton_tablet.addEventListener('click', function () {
    brands_tablet.classList.add('brands--expanded--tablet')
  })

  hideButton_tablet.addEventListener('click', function () {
    brands_tablet.classList.remove('brands--expanded--tablet')
  })
}

const article = document.querySelector('.page-end__article')
const showBtn = document.querySelector('.page-end__button--show')
const hideBtn = document.querySelector('.page-end__button--hide')

if (article && showBtn && hideBtn) {
  showBtn.addEventListener('click', function () {
    article.classList.add('page-end__article--expanded')
  })
  hideBtn.addEventListener('click', function () {
    article.classList.remove('page-end__article--expanded')
  })
}

const burgerBtns = document.querySelectorAll('.page-navigation__button--burger')
const asideMenu = document.querySelector('.page-container')
const overlay = document.querySelector('.overlay')

function toggleMenu() {
  if (asideMenu) asideMenu.classList.toggle('page-container--active')
  if (overlay) overlay.classList.toggle('overlay--active')
}

if (burgerBtns.length > 0) {
  burgerBtns.forEach(function (btn) {
    btn.addEventListener('click', toggleMenu)
  })
}
if (overlay) {
  overlay.addEventListener('click', toggleMenu)
}

const infoSection = document.querySelector('.information')
const infoShowBtn = document.querySelector('.brands__button--start--tabdesk')
const infoHideBtn = document.querySelector('.brands__button--end--tabdesk')

if (infoSection && infoShowBtn && infoHideBtn) {
  infoShowBtn.addEventListener('click', function () {
    infoSection.classList.add('information--expanded')
    if (typeof updateInfo !== 'undefined' && updateInfo) {
      updateInfo()
    }
  })
  infoHideBtn.addEventListener('click', function () {
    infoSection.classList.remove('information--expanded')
    if (typeof updateInfo !== 'undefined' && updateInfo) {
      updateInfo()
    }
  })
}
