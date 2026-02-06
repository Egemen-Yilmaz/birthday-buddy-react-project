import Person from "../Person/Person";

const PeopleList = ({ people }) => {
    return (
        <section>
            {people.map((person) => (
                <Person key={person.id} person={person} />
            ))}
        </section>
    );
};

export default PeopleList;