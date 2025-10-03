import { menuArray } from '/data.js'

const yourOrderArr = []
const menuContainer = document.getElementById('menu-container')
const yourOrderContainer = document.getElementById('your-order-container')
const modalOverlay = document.getElementById('modal-overlay')
const paymentForm = document.getElementById('payment-form')

function getMenuItemHtml(menuItem) {
    const {name, ingredients, id, price, emoji} = menuItem
    
    return `
    <section class='menu-card' id=${id}>
        <span class='menu-emoji'>${emoji}</span>
        <div class="menu-item-details">
            <h2>${name}</h2>
            <p>${ingredients}</p>
            <h3>$${price.toFixed(2)}</h3>
        </div>
        <button id="order-item" data-add="${id}">+</button>
    </section> 
    `
}

function renderMenu() {
    let menuItemHtml = ""
    menuArray.forEach(function(item) {
        const itemHtml = getMenuItemHtml(item)
        menuItemHtml += itemHtml
    })
    
    menuContainer.innerHTML = menuItemHtml
}

renderMenu()

document.addEventListener('click', function(e){
    const menuItemId = e.target.dataset.add
    const itemToRemoveIndex = e.target.dataset.remove
    
    if(menuItemId) {
        const clickedMenuItem = menuArray.find(function(item) {
            return item.id == menuItemId            
        })
        yourOrderArr.push(clickedMenuItem)
        console.log(yourOrderArr)
        renderOrder()
    }
    
    if(e.target.classList.contains('complete-order-btn')){
        modalOverlay.style.display = 'flex'
    }
    
    if(itemToRemoveIndex) {
        yourOrderArr.splice(itemToRemoveIndex, 1)
        renderOrder()
    }
    
})

paymentForm.addEventListener('submit', function(e) {
    e.preventDefault()
    const customerName = document.getElementById('name-input').value
    yourOrderArr.length = 0
    renderOrder()
    modalOverlay.style.display = 'none'
    const thankYouMessage = document.getElementById('thank-you-message')
    thankYouMessage.innerHTML = `<h3>Thanks ${customerName}! Your order is on its way</h3>`
    thankYouMessage.style.display = 'block'
})

function renderOrder() {
    const totalOrderPrice = yourOrderArr.reduce(function(total, currentItem){
        return total + currentItem.price
    },0)
    
    let yourOrderHtml = ""
    
        if(yourOrderArr.length > 0){
            yourOrderArr.forEach(function(item, index) {
            yourOrderHtml += `
            <div class="order-item">
                <p class="order-item-name">${item.name}</p>
                <button class="remove-btn" data-remove="${index}">remove</button>
                <p class="order-item-price">$${item.price.toFixed(2)}</p>
            </div>`
            
            })  
    
    const totalOrderCardHtml = `
        <div class="order-summary-card">
            <h2 class="your-order-title">Your order</h2>
            <div id="order-items-list">
                ${yourOrderHtml}
            </div>
            <div class="divider"></div>
            <div class="total-price-container">
                <p>Total price:</p>
                <p>$${totalOrderPrice.toFixed(2)}</p>
            </div>
            <button class="complete-order-btn">Complete order</button>
        </div>
    `
    yourOrderContainer.innerHTML = totalOrderCardHtml
    
} else {
    yourOrderContainer.innerHTML = ""
    }
}
