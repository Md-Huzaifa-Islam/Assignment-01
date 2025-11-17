function formatValue(value: string | number | boolean): string | number | boolean {
    if (typeof value === 'string') {
        return value.toUpperCase();
    } else if (typeof value === 'number') {
        return value * 10;
    } else {
        return !value;
    }
}

function getLength(value: string | any[]): number {
    if (typeof value === 'string') {
        return value.length;
    } else {
        return value.length;
    }
}


class Person {
    name: string;
    age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
    getDetails(): string {
        return `'Name: ${this.name}, Age: ${this.age}'`;
    }
}

function filterByRating(items: Array<{title: string; rating: number}>): Array<{title: string; rating: number}> {
    return items.filter(item => item.rating >= 4 && item.rating >= 0 && item.rating <= 5);
}

function filterActiveUsers(users: Array<{id: number; name: string; email: string; isActive: boolean}>): Array<{id: number; name: string; email: string; isActive: boolean}> {
    return users.filter(user => user.isActive);
}


interface Book {
    title: string;
    author: string;
    publishedYear: number;
    isAvailable: boolean;
}

function printBookDetails(book: Book): void {
    const availability = book.isAvailable ? 'Yes' : 'No';
    console.log(`Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${availability}`);
}

function getUniqueValues(array1: (string | number)[], array2: (string | number)[]): (string | number)[] {
    const result: (string | number)[] = [];
    
    for (let i = 0; i < array1.length; i++) {
        let isDuplicate = false;
        for (let j = 0; j < result.length; j++) {
            if (array1[i] === result[j]) {
                isDuplicate = true;
                break;
            }
        }
        if (!isDuplicate) {
            result[result.length] = array1[i];
        }
    }
    
    for (let i = 0; i < array2.length; i++) {
        let isDuplicate = false;
        for (let j = 0; j < result.length; j++) {
            if (array2[i] === result[j]) {
                isDuplicate = true;
                break;
            }
        }
        if (!isDuplicate) {
            result[result.length] = array2[i];
        }
    }
    
    return result;
}


function calculateTotalPrice(products: { name: string; price: number; quantity: number; discount?: number }[]): number {
    return products.reduce((total, product) => {
        const subtotal = product.price * product.quantity;
        const discountAmount = product.discount ? subtotal * (product.discount / 100) : 0;
        return total + (subtotal - discountAmount);
    }, 0);
}
