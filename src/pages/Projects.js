import Capstone from '../assets/images/Screenshot 2025-08-21 204446.png'; 
import wordpress from '../assets/images/Screenshot 2025-06-18 134932.png';
import Figma from '../assets/images/Screenshot 2025-08-27 005942.png'; 
import EMS from '../assets/images/Screenshot 2025-08-22 000307.png';
import drivetest from '../assets/images/Screenshot 2025-08-22 000457.png';
import net from '../assets/images/Screenshot 2025-08-22 000736.png';
import php from '../assets/images/Screenshot 2025-08-22 015822.png';  
import responsive from '../assets/images/Screenshot 2025-08-22 021845.png'; 
import SEO from '../assets/images/Screenshot 2025-08-23 000218.png';
import netmvc from '../assets/images/Screenshot 2025-08-23 000514.png'; 
function Projects() {
  return (

    <div className="container">
        <div className="row justify-content-center g-5 my-5">
            <div className="col-10 col-md-10 proj-div p-5 text-center" id="capstone">
                <h1>Dhriti Finance</h1>
                <h6 className='my-5'>Capstone Project using React Node Express MongoDb Mutler Stripe api/ui</h6>
                <img src={Capstone} className="img-fluid" alt="Capstone-project"/>
            </div>
            <div className="col-10 proj-div col-md-10 p-5 text-center" id="ems">
                <h1>Employee Management System</h1>
                <h6 className='my-5'>Project using React MongoDB GraphQl api/ui</h6>
                <img src={EMS} className="img-fluid" alt="EMS-project"/>
            </div>
            <div className="col-10 proj-div col-md-10 p-5 text-center" id="drive">
                <h1>Drive Test Website</h1>
                <h6 className='my-5'>Project using MongoDB express node</h6>
                <img src={drivetest} className="img-fluid" alt="Drivetest-project"/>
            </div>
            <div className="col-10 proj-div col-md-10 p-5 text-center" id="curry">
                <h1>Curry Couriers</h1>
                <h6 className='my-5'>Project using .NET and SQL</h6>
                <img src={net} className="img-fluid" alt="dotnet-project"/>
            </div>
            <div className="col-10 proj-div col-md-10 p-5 text-center" id="php">
                <h1>Cool reads</h1>
                <h6 className='my-5'>Project using PHP and SQL</h6>
                <img src={php} className="img-fluid" alt="PHP-project"/>
            </div>
            <div className="col-10 proj-div col-md-10 p-5 text-center" id="responsive">
                <h1>Event Sphere</h1>
                <h6 className='my-5'>Project using HTMl CSS only frontend responsive Web design</h6>
                <img src={responsive} className="img-fluid" alt="responsive-web-design-project"/>
            </div>
            <div className="col-10 proj-div col-md-10 p-5 text-center" id="seo">
                <h1>Lectec</h1>
                <h6 className='my-5'>Project to improve SEO standards of existing website</h6>
                <img src={SEO} className="img-fluid" alt="SEO-web-design-project"/>
            </div>
            <div className="col-10 proj-div col-md-10 p-5 text-center" id="netmvc">
                <h1>Travel Ease</h1>
                <h6 className='my-5'>Project using DOt net MVC core code first approach using sql</h6>
                <img src={netmvc} className="img-fluid" alt="NET-MVC-web-design-project"/>
            </div>
            <div className="col-10 proj-div col-md-10 p-5 text-center" id="wordpress">
                <h1>A Wordpress ecommerce Site</h1>
                <h6 className='my-5'>Practical using child theme</h6>
                <img src={wordpress} className="img-fluid" alt="wordpress-project"/>
            </div>
            <div className="col-10 proj-div col-md-10  p-5 text-center" id="figma">
                <h1>Figma UI/UX design</h1>
                <h6 className='my-5'>Project using Figma with 5 pages completely focuseed on UI and Ux</h6>
                <img src={Figma} className="img-fluid" alt="Figma-project"/>
            </div>
        </div>
    </div>
    
 )
}


export default Projects;