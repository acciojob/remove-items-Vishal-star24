const select = document.getElementById("colorSelect");
const button = document.getElementById("remove");
button.addEventListener("click", ()=>{
	if(select.selectedOptions.length>0){
		select.removeChild(select.selectedOptions[0])
	}else{
		console.log("Please select a color first")
	}
});
