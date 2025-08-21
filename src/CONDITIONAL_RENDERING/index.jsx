import React, { Component } from 'react'
import HomePage from './HomePage'
import LoginPage from './LoginPage'

 class CONDITIONAL_RENDERING extends Component {

    constructor(props) {
      super(props)
    
      this.state = {
         isLoggedIn : true
      }
    }
    
  render() {

    const {isLoggedIn} = this.state
    let element;
    // if(isLoggedIn){
    //     element = <HomePage/>
    // }
    // else {
    //     element = <LoginPage/>
    // }
  
     element = isLoggedIn ? <HomePage/> : <LoginPage/>
    return (
        <div>
            {element}
            {/* {isLoggedIn && <HomePage/>} */}
        </div>
    )
    
    

//    if(this.state.isLoggedIn){
//     return <HomePage/>
//    }
//    else{
//     return <LoginPage/>
//    }
  }
}
export default CONDITIONAL_RENDERING
