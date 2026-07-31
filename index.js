function appendItems(value){
document.getElementById("display").value += value
}
function deleteItems(value){
document.getElementById("display").value = ""
}
function resultItems(){
    const result = eval(document.getElementById("display").value);
    document.getElementById('display').value = result
}
function delItems(){
   const clear = document.getElementById("display");
   clear.value=clear.value.slice(0,-1)
}