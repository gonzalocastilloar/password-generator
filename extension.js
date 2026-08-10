const vscode = require('vscode');
const crypto = require('crypto');

// Variable global para guardar el último código generado
var ultimoGenerado = '';

function activate(context) {
	const generar = vscode.commands.registerCommand('password-generator-for-vscode.createPassword', async function () {
		let longitudInput = await vscode.window.showInputBox({
			prompt: 'Tamaño (entre 5 y 100):',
			placeHolder: 'Por defecto: 20 caracteres'
		});

		// Si el usuario presiona ESC o cancela, salimos de la función de forma segura
		if (longitudInput === undefined) {
			return;
		}

		// Convertimos a número. Si está vacío o no es un número válido, usamos 20 por defecto
		let longitud = parseInt(longitudInput, 10);
		if (isNaN(longitud) || longitud === 0) {
			longitud = 20;
		}

		let nuevoCodigo = generarCodigoAlfanumerico(longitud);

		// ¡CORRECCIÓN CRÍTICA!: Guardamos el código generado en la variable global antes de copiarlo
		ultimoGenerado = nuevoCodigo;

		// Copiamos al portapapeles pasándole el código
		await copiarAlPortapapeles(nuevoCodigo);
	});

	context.subscriptions.push(generar);

	const copiar = vscode.commands.registerCommand('password-generator-for-vscode.copyLast', async function () {
		// Validamos si efectivamente hay algo guardado
		if (ultimoGenerado !== '') {
			await copiarAlPortapapeles(ultimoGenerado);
		} else {
			// Cambiado a showWarningMessage para que resalte que es una advertencia
			vscode.window.showWarningMessage('No se generaron códigos anteriormente.');
		}
	});
	context.subscriptions.push(copiar);
}

function deactivate() { }

async function copiarAlPortapapeles(_codigo) {
	try {
		await vscode.env.clipboard.writeText(_codigo);
		// Mostramos también el código copiado para dar mejor feedback al usuario
		vscode.window.showInformationMessage(`¡Código copiado al portapapeles!: ${_codigo}`);
	} catch (error) {
		vscode.window.showErrorMessage('Error al copiar al portapapeles: ' + error.message);
	}
}

function generarCodigoAlfanumerico(longitud) {
	// Validar y asegurar que la longitud esté estrictamente entre 5 y 100
	const tamano = Math.min(Math.max(longitud, 5), 100);

	// Diccionario con solo letras (mayúsculas/minúsculas) y números
	const caracteres = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
	const totalCaracteres = caracteres.length;

	let resultado = '';

	// Generamos bytes aleatorios de forma segura para evitar repeticiones
	const bytesAleatorios = crypto.randomBytes(tamano);

	for (let i = 0; i < tamano; i++) {
		resultado += caracteres.charAt(bytesAleatorios[i] % totalCaracteres);
	}

	return resultado;
}

module.exports = {
	activate,
	deactivate
}
