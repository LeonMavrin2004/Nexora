// ResultsCount: shows how many posts are displayed out of all the posts
function ResultsCount({ shown, total }) {
  return (
    <p>
      מוצגים {shown} מתוך {total}
    </p>
  );
}

export default ResultsCount;