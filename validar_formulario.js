function validar(formulario){
    /*
    vamos a crear una funcion 
    para validar un minimo de caracteres en el nombre 
    */
    if(formulario.nombre.value.length<3){
        alert("porfavor ingrese un nombre mayor de 3 caracteres:");
        formulario.nombre.focus();
        return false;
    }
    var abcOK= "QWERTYUIOPASDFGHJKLÑZXCVBNM"+"qwertyuiopasdfghjklñzxcvbnm"+" ";
    var checkString= formulario.nombre.value ;
    var allValid = true;
    
    for(var i =0; i<checkString.length;i++){
        var caracteres = checkString.charAt(i);
        for (var j=0; j<abcOK.length;j++){
            if(caracteres==abcOK.charAt(j))
                break;
        }
        if(j == abcOK.length){
            allValid= false;
            break;
        }
    }
    if(!allValid){
        alert("porfavor escriba unicamente letras en el campo nombre");
        formulario.nombre.focus();
        return false;
        
    }
    var numOK ="1234567890";
    var checkNum = formulario.edad.value ;
    var numValid = true;
        for(var i =0; i<checkNum.length;i++){
        var caracteres = checkNum.charAt(i);
        for (var j=0; j<numOK.length;j++){
            if(caracteres==numOK.charAt(j))
                break;
        }
        if(j == numOK.length){
            numValid= false;
            break;
        }
    }
    if(!numValid){
        alert("porfavor escriba unicamente numeros en el campo edad");
        formulario.edad.focus();
        return false;
        
    }
    var correo = formulario.email.value; // Asegúrate que en tu HTML el input tenga name="email"
    var patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!patron.test(correo)) {
        alert("Por favor, ingrese un correo electrónico válido (ejemplo: nombre@dominio.com)");
        formulario.email.focus();
        return false;
    }
    
    return true;
}