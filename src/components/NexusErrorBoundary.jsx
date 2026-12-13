import React from 'react';
// Optional shopping experience must never take down its parent storefront.
export default class NexusErrorBoundary extends React.Component {
 constructor(props){super(props);this.state={failed:false};}
 static getDerivedStateFromError(){return {failed:true};}
 render(){return this.state.failed?null:this.props.children;}
}
