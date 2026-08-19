import MeetupList from "../components/meetups/MeetupList";

 const DUMMY_MEETUPS = [
   {
     id: "m1",
     title: "A First Meetup",
     image:
       "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Stadtbild_M%C3%BCnchen.jpg/960px-Stadtbild_M%C3%BCnchen.jpg",
     address: "Firstmeetup adress",
     description: "This a first meetup",
   },
   {
     id: "m2",
     title: "A 2nd Meetup",
     image:
       "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Stadtbild_M%C3%BCnchen.jpg/960px-Stadtbild_M%C3%BCnchen.jpg",
     address: "Secondmeetup adress",
     description: "This a 2nd meetup",
   },
 ];

export default function HomePage(props) {
  return <MeetupList meetups={props.meetups} />;
}

// export async function getServerSideProps(){

//   return {
//     props: {
//       meetups: DUMMY_MEETUPS,
//     },
//   };

// }



export async function getStaticProps() {
  return {
    props: {
      meetups: DUMMY_MEETUPS,
    },
    revalidate:1
  };
}