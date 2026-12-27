import { cpfValidator } from "cpf-cnpj-validator";

export const maskCpf = (value: string) => {
    const numbers = value.replace(/\D/g, "").slice(0, 11);
    let isValid = value ? cpfValidator.isValid(numbers) : true
    return {
        value: numbers
            .replace(/^(\d{3})(\d)/, "$1.$2")
            .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
            .replace(/\.(\d{3})(\d{1,2})$/, ".$1-$2"),
        isValid: isValid
    }
}

