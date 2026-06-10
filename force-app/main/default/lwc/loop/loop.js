import { LightningElement } from 'lwc';

export default class Loop extends LightningElement {
    contacts = [
        {
            Id: 1,
            Name: 'John Doe',
            Email: 'john.doe@example.com',
            Phone: '9876543210'
        },
        {
            Id: 2,
            Name: 'Jane Smith',
            Email: 'janesmith@gmail.com',
            Phone: '8765432109'
        },
        {
            Id: 3,
            Name: 'Bob Johnson',
            Email: 'bob.johnson@example.com',
            Phone: '7654321098'
        }
    ]
}