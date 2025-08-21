import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

const ReactBootstrap = () => {
  return (
    <Card style={{width: "20rem",backgroundColor: "black",color: "white"}} className="p-2">
       <Card.Body>
         <Card.Title>Card Title</Card.Title>
        <Card.Text>Lorem ipsum dolor sit amet consectetur adipisicing elit.
             Consectetur magni fugit perspiciatis 
             voluptates deleniti etempore.</Card.Text>
             <Button>learn more</Button>
       </Card.Body>
    </Card>
  )
}

export default ReactBootstrap 