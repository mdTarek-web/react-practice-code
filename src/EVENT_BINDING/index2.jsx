import React, { Component } from 'react'

 class EVENT_BINDING2 extends Component {

    handleparentClick = (event) =>{
         console.log('parent event:',event);
    }

    handleChildClick = (event) =>{
        // event.stopPropagation();
         console.log('child event:',event);
    }
  render() {
    return (
      <div className="parent" noClick={this.handleparentClick}>
        <h1>welcome everyone</h1>
        <button onClick={this.handleChildClick}>+</button>
      </div>
    )
  }
}
 export default EVENT_BINDING2