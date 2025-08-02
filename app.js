//const body =document.getElementById('body');
//const button =document.querySelectorAll('li');
//console.log(button);

/*const redColor =document.querySelector('.red');
redColor.addEventListener('click',function(){
	body.style.backgroundColor='#c0392b';
});

const greenColor =document.querySelector('.green');
greenColor.addEventListener('click',function(){
	body.style.backgroundColor='#2ecc71';
});

const blueColor =document.querySelector('.blue');
blueColor.addEventListener('click',function(){
	body.style.backgroundColor='#2980b9';
})

const pinkColor = document.querySelector('.pink');
pinkColor.addEventListener('click',function(){
	body.style.backgroundColor='#fd79a8';
})*/
/*button.forEach(function(value){
	value.addEventListener('click',function(){
		let className =this.classList.value;
		body.style.backgroundColor=className;
	})
})*/
const body2 =document.getElementById('body');
const button2 =document.querySelectorAll('li');
/*button.forEach(function(value){
	value.addEventListener('click',function(){
		let className =this.classList[0];
		let color='';
		if(className === 'red'){
			color ='#c0392b'
		}
		if(className === 'green'){
			color ='#2ecc71'
		}
		if(className === 'blue'){
			color ='#2980b9'
		}
		if(className === 'pink'){
			color ='#fd79a8'
		}
		body.style.backgroundColor=color;
	})
})*/

button2.forEach(function(value){
	value.addEventListener('click',function(){
		let className =this.classList.value;
		body2.style.backgroundColor=className;
	})
	

})