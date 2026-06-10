import { LightningElement, api, wire, track } from 'lwc';
export default class Decorator extends LightningElement {
    @api name;
    @track age;
    
    user = {
        name: 'John Doe',
        age: 30,
        address: {
            street: '045, ABC Street',
            city: 'Noida Sector 62',
            email: 'johnDoe@example.com',
            phone: '123-456-7890',
            country: {
                name: 'India',
            },
            state: {
                name: 'Uttar Pradesh',
                statecode: 'UP'
            },
            city: {
                name: 'Lucknow',
            }
        }

    }

}