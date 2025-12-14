import { dummiesV } from './dummies';
import { Menu_Items } from './menuItems';

export const inPeople = getPeople(dummiesV)
export function getPeople(rawData) {
    return rawData.map(person => ({
        id: person.id,
        name: person.name,
        email: person.Email, 
        password: person.password,
    }));
}

export let inFruits = getFruits(Menu_Items)
export function getFruits(rawData) {
    return rawData.map(item => ({
        id: item.id,
        title: item.title,
        price: item.price, 
        checked: item.checked,
    }));
}