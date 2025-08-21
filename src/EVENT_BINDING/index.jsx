import React, { Component } from 'react'

export default class EVENT_BINDING extends Component {

  // handleClick= () =>{
  //    this.setState({
  //     count : this.state.count + 1
  //    })
  // }

  handleClick(){
    this.setState({
        count : this.state.count + 1
    })
  }
  constructor(props) {
    super(props)
  
    this.state = {
       count : 0
    }
    // this.handleClick = this.handleClick.bind(this);
  }
  
  render() {
    return (
      <div>
        <h1>{this.state.count}</h1>
        <button onClick={this.handleClick.bind(this)}>increase</button>
      </div>
    )
  }
}
