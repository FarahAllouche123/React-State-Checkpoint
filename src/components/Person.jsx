import React, { Component } from 'react';

export default class Person extends Component {
  constructor(props) {
    super(props);
    // - objet person (fullName, bio, image, profession)
    // - time : compteur du temps écoulé depuis le montage
    this.state = {
      person: {
        fullName: "Elon Musk",
        bio: "Entrepreneur, engineer, and CEO of multiple companies",
        imgSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpdIJKe0lIjqEm9sFSipTNr9GwaehFW_lJ0Q&s",
        profession: "CEO / Engineer"
      },

      time: 0
    };
  }

  
  componentDidMount = () => {

    //  setInterval : met à jour le state chaque seconde
    this.timer = setInterval(() => {
      this.setState({ time: this.state.time + 1 });
    }, 1000);
  };

  // nettoyage du timer pour éviter les fuites mémoire
  componentWillUnmount = () => {
    clearInterval(this.timer);
  };

  render() {
    return (
      <div className="profile-card">

        {/* Affichage des données de la personne */}
        <h2>{this.state.person.fullName}</h2>
        <h3>{this.state.person.bio}</h3>

        {/*  Affichage du temps écoulé depuis le montage */}
        <p>Time: {this.state.time}</p>

        {/*  Image du profil */}
        <img
          src={this.state.person.imgSrc}
          alt="my picture"
          style={{ borderRadius: '35px' }}
        />

        <h3>{this.state.person.profession}</h3>
      </div>
    );
  }
}