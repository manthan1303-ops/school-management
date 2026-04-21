export function CountLessThanLetter(name: string, limit: number, message: string) {
    
    if (name.length <= limit) {
        return message;
    }
    return null; // no error
}

export function CountGreaterThanLetter(name: string, limit: number, message: string) {
    // console.log(name, limit, message)
    if (name.length >= limit) {
        return message;
    }
    return null; // no error
}

// export function OwnerType(ownername: string, limit: number, message: string) {
//     // console.log(name, limit, message)
//     if (ownername.length < limit) {
//         return message;
//     }
//     return null; // no error
// }

export function NumberGreaterThanLimit(VariableName: number, limit: number, message: string) {
    console.log(VariableName, limit);
    if (VariableName >= limit) {
        return message;
    }
    return null;
}

export function NumberLessThanLimit(VariableName: number, limit: number, message: string) {
    if (VariableName < limit) {
        return message;
    }
    return null;
}

export function DateGreaterthanLimit(Date: string, limit: number, message: string) {
    if (Date.length > limit) {
        return message;
    }
    return null;
}

export function Gender(gender: string, message: string) {
    if (gender != "Male" && gender != "Female" && gender != "Other") {
        return message;
    }
    return null;
}

function vali(email: string) {
    const pat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pat.test(email)
}

export function EmailCheking(email: string, message: string) {
    if (!vali(email)) {
        return message;
    }
    return null;
}

export function StatusType(status: string, message: string) {
    if (status != "Paid" && status != "Pendding") {
        return message;
    }
    return null;
}

export function PhoneNumberChecking(phone: string, message: string) {
    if (phone.length < 10 || phone.length > 14) {
        return message;
    }
}
