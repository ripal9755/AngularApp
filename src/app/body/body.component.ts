import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-body',
  templateUrl: './body.component.html',
  styleUrls: ['./body.component.css']
})
export class BodyComponent implements OnInit {

  constructor() { }
  text: string = "";
  placeholder: string =" Enter your text here";

  ngOnInit(): void {
    this.text="This is your text content";
  }

  saveData(): void{
    console.log("Data Saved");
  }

}
