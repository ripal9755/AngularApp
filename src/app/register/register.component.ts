import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

    constructor() { }
  text: string = "";
  name: string ='';
  email: string='';
  password: string='';
  phone: string ='';

  placeholder: string =" Enter your text here";

  ngOnInit(): void {
    this.text="This is your text content";
  }

  // saveData(): void{
  //   console.log("Data Saved");
  //   console.log(this.name);

  // }

  onSubmit(){
    console.log(this.name);
    console.log(this.email);
    console.log(this.phone);
  }
}
