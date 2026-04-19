import React, { Component } from 'react';
import Person from './components/Person';
import './App.css';
import './button.css';
export default class App extends Component {
  constructor(props) {
    super(props);

    // etat principal contenant le booléen "shows"
    // utilisé pour afficher / cacher le composant Person
    this.state = {
      shows: false,
    };
  }

  //  Fonction qui bascule l'état (toggle)
  toggle = () => {
    this.setState({ shows: !this.state.shows });
  }

  render() {
    return (
      <div className='App'>

        {/*  Bouton qui déclenche le toggle de l'affichage */}
        <button onClick={this.toggle}>Shows</button>

        {/*  Affichage conditionnel :*/}
        {this.state.shows && <Person />}

      </div>
    );
  }
}