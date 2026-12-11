const select = document.getElementById("colorSelect");
const button = document.getElementById("remove");
button.addEventListener("click", ()=>{
	select.removeChild(select.selectedOptions[0])
});
