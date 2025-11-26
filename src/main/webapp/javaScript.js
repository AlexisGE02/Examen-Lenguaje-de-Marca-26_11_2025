/**
 * 
 */

var moneda = "";
function loging(){
	let nombre = document.getElementById("nombre").value;
	document.getElementById("titulo").innerText="IMAGIN "+nombre;
	
}

var saldo = 0;
var valor
function ingresarDinero(){
	if (Number(document.getElementById("ingreso").value)<0){
		alert("No puede usted ingresar una cantidad negativa")
	}else{
	saldo += Number(document.getElementById("ingreso").value);
	document.getElementById("saldo").innerText=saldo+"€";}
	document.getElementById("listaMovimientos").innerHTML += "<li>Ingresados: " + Number(document.getElementById("ingreso").value) +"€"+ "</li>";
}
function retirarDinero(){
	
	if (Number(document.getElementById("ingreso").value)<0){
			alert("No puede usted retirar una cantidad negativa")
		}else{	
	if (saldo<Number(document.getElementById("ingreso").value)){
		alert("No tiene la cantidad suficiente en su saldo")
	}else{
	saldo -= Number(document.getElementById("ingreso").value);	
	document.getElementById("saldo").innerText=saldo+"€";}
	document.getElementById("listaMovimientos").innerHTML += "<li>Retirados: " + Number(document.getElementById("ingreso").value) +"€"+ "</li>";
	}
	
}


function invertirDinero(){
	document.getElementById("listaInversion").innerHTML ="";
	let dineroInversion = Number(document.getElementById("inversion").value);
	document.getElementById("listaMovimientos").innerHTML += "<li>Consulta de inversion de: " + Number(document.getElementById("inversion").value) +"€"+"</li>";
	if (dineroInversion>5000){alert("Las Inversiones de más de 5000€ debe consultarlas con un gestor en nuestras oficinas, lamentamos las molestias")
	}else{	if (dineroInversion<1000){
			dineroInversion = (dineroInversion * 1.01);
			document.getElementById("listaInversion").innerHTML += "<li>Enero: " + dineroInversion + "</li>";
			dineroInversion = (dineroInversion * 1.01);
			document.getElementById("listaInversion").innerHTML += "<li>Febrero: " + dineroInversion + "</li>";
			dineroInversion = (dineroInversion * 1.01);
			document.getElementById("listaInversion").innerHTML += "<li>Marzo: " + dineroInversion + "</li>";
			dineroInversion = (dineroInversion*1.01);
			document.getElementById("listaInversion").innerHTML += "<li>Abril: " + dineroInversion + "</li>";
			dineroInversion = (dineroInversion * 1.01);
			document.getElementById("listaInversion").innerHTML += "<li>Mayo: " + dineroInversion + "</li>";
			dineroInversion = (dineroInversion * 1.01);
			document.getElementById("listaInversion").innerHTML += "<li>Junio: " + dineroInversion + "</li>";
			dineroInversion = (dineroInversion * 1.01);
			document.getElementById("listaInversion").innerHTML += "<li>Julio: " + dineroInversion + "</li>";
			dineroInversion = (dineroInversion * 1.01);
			document.getElementById("listaInversion").innerHTML += "<li>Agosto: " + dineroInversion + "</li>";
			dineroInversion = (dineroInversion * 1.01);
			document.getElementById("listaInversion").innerHTML += "<li>Septiembre: " + dineroInversion + "</li>";
			dineroInversion = (dineroInversion * 1.01);
			document.getElementById("listaInversion").innerHTML += "<li>Octubre: " + dineroInversion + "</li>";
			dineroInversion = (dineroInversion * 1.01);
			document.getElementById("listaInversion").innerHTML += "<li>Noviembre: " + dineroInversion + "</li>";
			dineroInversion = (dineroInversion * 1.01);
			document.getElementById("listaInversion").innerHTML += "<li>Diciembre: " + dineroInversion + "</li>";
			}else{		if(dineroInversion>1000){
					
				
					dineroInversion = (dineroInversion * 1.025);
					document.getElementById("listaInversion").innerHTML += "<li>Enero: " + dineroInversion + "</li>";
					dineroInversion = (dineroInversion * 1.025);
					document.getElementById("listaInversion").innerHTML += "<li>Febrero: " + dineroInversion + "</li>";
					dineroInversion = (dineroInversion * 1.025);
					document.getElementById("listaInversion").innerHTML += "<li>Marzo: " + dineroInversion + "</li>";
					dineroInversion = (dineroInversion * 1.025);
					document.getElementById("listaInversion").innerHTML += "<li>Abril: " + dineroInversion + "</li>";
					dineroInversion = (dineroInversion * 1.025);
					document.getElementById("listaInversion").innerHTML += "<li>Mayo: " + dineroInversion + "</li>";
					dineroInversion = (dineroInversion * 1.025);
					document.getElementById("listaInversion").innerHTML += "<li>Junio: " + dineroInversion + "</li>";
					dineroInversion = (dineroInversion * 1.025);
					document.getElementById("listaInversion").innerHTML += "<li>Julio: " + dineroInversion + "</li>";
					dineroInversion = (dineroInversion * 1.025);
					document.getElementById("listaInversion").innerHTML += "<li>Agosto: " + dineroInversion + "</li>";
					dineroInversion = (dineroInversion * 1.025);
					document.getElementById("listaInversion").innerHTML += "<li>Septiembre: " + dineroInversion + "</li>";
					dineroInversion = (dineroInversion * 1.025);
					document.getElementById("listaInversion").innerHTML += "<li>Octubre: " + dineroInversion + "</li>";
					dineroInversion = (dineroInversion * 1.025);
					document.getElementById("listaInversion").innerHTML += "<li>Noviembre: " + dineroInversion + "</li>";
					dineroInversion = (dineroInversion * 1.025);
					document.getElementById("listaInversion").innerHTML += "<li>Diciembre: " + dineroInversion + "</li>";
					}else{}}
	}
	

}
function condiciones(){
	valor = document.getElementById("check").value;
	if (valor){
		document.getElementById("botonUno").disabled=false;
		document.getElementById("botonDos").disabled=false;
	}else{
		document.getElementById("botonUno").disabled=true;
		document.getElementById("botonDos").disabled=true;

	}
}
