import { useSelector, useDispatch } from "react-redux";
import { clearList, resetList } from "./features/birthday/birthdaySlice";
import PeopleList from "./components/PeopleList/PeopleList";

const App = () => {

  const dispatch = useDispatch();
  const { people } = useSelector((state) => state.birthday);


  return (
    <main>
      <section className="container">
        <h3>{people.length} Birthdays Today</h3>
        <PeopleList people={people} />

        {people.length > 0 ? (
          <button className="btn" onClick={() => dispatch(clearList())}>Clear All</button>
        ) : (
          <button className="btn" onClick={() => dispatch(resetList())}>
            Reset List
          </button>
        )}
      </section>
    </main>
  );
};


export default App;
