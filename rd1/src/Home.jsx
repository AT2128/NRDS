export default function Home() {
  return (
    <>
      <h1>Welcom to My Platform</h1>
      <div className="alert alert-warning mt-3 shadow-sm rounded">
        <h5 className="text-danger">Terms & Conditions</h5>
        <ul className="mb-0">
          <li>The minimum and maximum deposit period is 12 months</li>
          <li>Completion of 12 months is mandatory</li>
          <li>
            After completing 12 months, 14% interest will be given on the total
            deposited amount and the full amount will be returned
          </li>
          <li>Withdrawal before 12 months will attract a penalty</li>
          <li>In such cases, 40% of the total amount will be deducted</li>
        </ul>
        <ul className="mb-0">
          <li>न्यूनतम एवं अधिकतम जमा अवधि 12 महीने है</li>
          <li>12 महीने पूर्ण करना अनिवार्य है</li>
          <li>
            12 महीने पूर्ण होने पर कुल जमा राशि पर 14% ब्याज दिया जाएगा और पूरी
            राशि वापस कर दी जाएगी
          </li>
          <li>12 महीने से पहले निकासी करने पर पेनल्टी लगेगी</li>
          <li>ऐसी स्थिति में कुल राशि का 40% काट लिया जाएगा</li>
        </ul>
      </div>
    </>
  );
}
