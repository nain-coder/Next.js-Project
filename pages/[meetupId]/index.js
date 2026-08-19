import { Fragment } from "react";
import MeetupDetails from "../../components/meetups/MeetupDetails";
export default function MeetupDetail(props){
    return (
      <MeetupDetails
       image="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Stadtbild_M%C3%BCnchen.jpg/960px-Stadtbild_M%C3%BCnchen.jpg" 
       title="A first Meetup"
       address="Some Adress"
       description="Some description"
       />
    );
}

export async function getStaticPaths() {
  return {
    fallback:false,
    paths: [
      {
        params: { meetupId: "m1" },
      },
      {
        params: { meetupId: "m2" },
      },
    ],
  };
}

export async function getStaticProps(context){

const meetupId= context.params.meetupId
console.log(meetupId)
  return {
    props:{
      meetupData:{
        id:meetupId,
         image:"https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Stadtbild_M%C3%BCnchen.jpg/960px-Stadtbild_M%C3%BCnchen.jpg", 
       title:"A first Meetup",
       address:"Some Adress",
       description:"Some description",
      }
    }
  }
}