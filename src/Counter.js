import React,{Component} from "react";
class Counter extends Component{
state = {count : 0};
incrementcount = () => this.setstate({count : this.state.count+1});
render() {
return() {
  <div>
  <h1>
  counter using class Component</h1>
  <p>count:(this.state.count)</p>
  <button onclick :(this.incrementcount)> increment </button>
  </div>
};
}
}
export default Counter ;
