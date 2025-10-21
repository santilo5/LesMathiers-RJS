import Cartwidget from './Cartwidget'

function Navbar () {
    return  (
        <nav>
    <div>
      <h1>LesMathiers</h1>
      <ul>
        <li> Mates </li>
        <li>Yerbas</li>
        <li>Bombillas</li>
        <li>Bolsos</li>
      </ul>  
      <Cartwidget></Cartwidget>
      </div>
    </nav>
    )

}
export default Navbar