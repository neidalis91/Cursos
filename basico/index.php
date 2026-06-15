<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Seleccionar Clima</title>
</head>
<body>
   
    <form method="POST">
        <label for="clima">Seleccione el clima favorito:</label>
        <select name="clima" id="clima">
            <option value="">-- Seleccione --</option>
            <option value="frio">Frío</option>
            <option value="calido">Cálido</option>
            <option value="templado">Templado</option>
        </select>
        <br><br>
        <labe for="ubicacion">Seleccione su ubicacion favorita</h2>
        <select name="ubicacion" id="ubicacion">
        <option value="">-- Seleccione --</option>
            <option value="norte">Norte</option>
            <option value="sur">Sur</option>
            <option value="este">Este</option>
            <option value="este">Oeste</option>
        </select>
        <br><br>
        <labe for="turistico">Seleccione su Lugar Turistico</h2>
        <select name="turistico" id="turistico">
        <option value="">-- Seleccione --</option>
            <option value="mar">Mar</option>
            <option value="llano">Llano</option>
            <option value="desierto">Desierto</option>
            <option value="valle">Valle</option>
        </select>
        <br><br>
        <button type="submit">Enviar</button>
    </form>
</body>
</html>


<?php  
function  suma(){
    $valor1 = 8;
    $valor2 = 6;
    $resultado = $valor1 +  $valor2;
    print_r($resultado);

}
// suma();

//  turismo
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $climas = array(
        "Bogotá" => "frio",
        "Montería" => "calido",
        "Medellín" => "templado"
    );

    $ubicaciones =  array(
        "Guajira" => "norte",
        "Leticia" => "sur",
        "Santande" => "este",
        "Antioquia" => "oeste"
    );

    $turismo =  array(
        "Santa marta" => "mar",
        "Villavicencio" => "llano",
        "Riohacha" => "desierto",
        "Quindio" => "valle"
    );

    $clima = $_POST["clima"] ?? null;
    if($clima ?? ""){
        switch ($clima) {
            case "frio":
                $clave = array_search("frio", $climas); 
                echo "<p>La ciudad recomendada es: <strong>$clave</strong></p>";
                break;
            case "calido":
                $clave = array_search("calido", $climas); 
                echo "<p>La ciudad recomendada es: <strong>$clave</strong></p>";
                break;
            case "templado":
                $clave = array_search("templado", $climas); 
                echo "<p>La ciudad recomendada es: <strong>$clave</strong></p>";
                break;
            default:
                echo "<p>Destino inválido</p>";
                break;
        }
    }

    $ubicacion = $_POST["ubicacion"] ?? null;
    if($ubicacion ?? ""){
        switch ($ubicacion) {
            case "norte":
                $clave = array_search("norte", $ubicaciones); 
                echo "<p>El lugar recomendado es: <strong>$clave</strong></p>";
                break;
            case "sur":
                $clave = array_search("sur", $ubicaciones); 
                echo "<p>El lugar recomendado es: <strong>$clave</strong></p>";
                break;
            case "este":
                $clave = array_search("este", $ubicaciones); 
                echo "<p>El lugar recomendado es: <strong>$clave</strong></p>";
                break;
            case "oeste":
                $clave = array_search("oeste", $ubicaciones); 
                echo "<p>El lugar recomendado es: <strong>$clave</strong></p>";
                break; 
            default:
                echo "<p>Destino inválido</p>";
                break;
        }
    }

    $turistico = $_POST["turistico"] ?? null;
    if($turistico ?? ""){
        switch ($turistico) {
            case "mar":
                $clave = array_search("mar", $turismo); 
                echo "<p>El lugar recomendado es: <strong>$clave</strong></p>";
                break;
            case "desierto":
                $clave = array_search("desierto", $turismo); 
                echo "<p>El lugar recomendado es: <strong>$clave</strong></p>";
                break;
            case "valle":
                $clave = array_search("valle", $turismo); 
                echo "<p>El lugar recomendado es: <strong>$clave</strong></p>";
                break;
            case "llano":
                $clave = array_search("llano", $turismo); 
                echo "<p>El lugar recomendado es: <strong>$clave</strong></p>";
                break;   
            default:
                echo "<p>Ubicacion inválida</p>";
                break;
        }
    }
    
}
?>

