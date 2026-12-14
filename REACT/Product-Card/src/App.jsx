import React, { Component } from 'react'
import Card from './Card'

export default class App extends Component {
  render() {
    return (
      <>
        <h1>Product Collection</h1>
        <div className="container">
          <Card
            img="https://plus.unsplash.com/premium_photo-1677838847804-4054143fb91a?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            heading="Sony Headphone"
             description="who-1000 wireless industry learning noise cancelling headphone | white"
          />
          <Card
            img="https://images.unsplash.com/photo-1684573573596-38d19a0c0776?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            heading="Sony Watch"
            description="who-1000 industry learning sony Watch.excellent watch for Mens and also Women`s| black"
          />
          <Card
            img="https://images.unsplash.com/photo-1606986628470-26a67fa4730c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
            heading="Sony Camera"
            description="black and silver nikon dslr camera."

          />
        </div>
      </>
    )
  }
}
