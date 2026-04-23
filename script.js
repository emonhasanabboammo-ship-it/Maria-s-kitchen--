// script.js (WhatsApp Integrated)
const modal = document.getElementById('orderModal');
const foodNameDisplay = document.getElementById('foodName');

function openModal(name) {
    modal.style.display = 'flex';
    foodNameDisplay.innerText = "Ordering: " + name;
}

function closeModal() {
    modal.style.display = 'none';
}

document.getElementById('orderForm').onsubmit = function(e) {
    e.preventDefault();
    
    const food = foodNameDisplay.innerText.replace("Ordering: ", "");
    const name = this.querySelectorAll('input')[0].value;
    const address = this.querySelectorAll('input')[1].value;
    const phone = this.querySelectorAll('input')[2].value;

    // তোমার নাম্বার এখানে দাও (যেমন: 8801624269561)
    const whatsappNumber = "8801624269561"; 
    const message = `Hello Maria's Kitchen! %0A New Order: *${food}* %0A Name: ${name} %0A Address: ${address} %0A Phone: ${phone}`;
    
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${message}`;
    
    window.open(whatsappURL, '_blank'); // সরাসরি হোয়াটসঅ্যাপ ওপেন হবে
    closeModal();
    this.reset();
}
