import Card from "./card"

function Section(prop){
    // const array = [];
    return(
        <div>
            <div className="section">
                <Card
                    name="Dattu"
                    id="CRML003" 
                    phone="9182762268"
                    email="dattu@gmail.com"                 
                />
            </div>

            <div className="section-2">    
                <Card
                    name="Seshu"
                    id="CRML001"
                    phone="7995689499"
                    email="seshu@gmail.com"
                />    
            </div>
        </div>

    );
}

export default Section;