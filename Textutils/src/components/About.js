import React, { useState } from 'react'

export default function About(props) {

  let myStyle={
    color: props.mode ==='dark'?'white':'black',
    backgroundColor:props.mode ==='dark'?'black':'white',
    border: '.5px solid',
    borderColor: props.mode === 'dark'?'white':'black'
  }




  return (
    <>
      <h1 className='my-4' style={myStyle}>About Us</h1>
      <div className="container" style={myStyle}>
        <div className="accordion" i d="accordionExample" style={myStyle}>
          
          <div className="accordion-item"style={myStyle}>
            <h2 className="accordion-header"style={myStyle}>
              <button className="accordion-button" style={myStyle}
                type="button" data-bs-toggle="collapse"
                data-bs-target="#collapseOne">
                Accordion Item #1
              </button>
            </h2>
            <div id="collapseOne" className="accordion-collapse collapse show"style={myStyle}>
              <div className="accordion-body" style={myStyle}>
                <strong>This Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo provident natus voluptatibus eaque at laboriosam similique, totam impedit illo quae suscipit expedita animi sit porro ut tenetur dolorum! Impedit, nulla?
                Assumenda laborum cumque atque corrupti expedita, quas placeat nesciunt ut suscipit necessitatibus! Odio inventore eos illum nisi ipsam quasi. Exercitationem aperiam ex quas qui, a in velit fugit dicta tenetur.
                Quidem, totam aspernatur! Expedita eveniet non minus rem consequuntur voluptates eum earum sequi. Qui debitis sapiente adipisci, similique quibusdam blanditiis facere accusantium, impedit dolor odio nihil illo reiciendis vero eos.
                Porro molestias ad commodi ut? Animi officiis numquam, non neque eius nesciunt corrupti quo provident temporibus maiores repellendus velit, ut ratione atque ea placeat id perferendis autem quis. Aut, nostrum?
                Quaerat alias quidem hic suscipit ut eum nihil odio quo aspernatur vitae, dolore facere! Non libero, sunt ea repellat deserunt consequuntur fugiat repellendus corrupti aperiam necessitatibus magni aliquam doloribus! Ducimus!
                Minima provident eum odio voluptas eaque, repellat mollitia! Commodi numquam est exercitationem quisquam consectetur recusandae eius architecto cupiditate placeat vero earum optio rerum dolorem, odit eum laborum tempore ipsum impedit.
                Illo dolores animi et? Facere, saepe debitis numquam ea illum odio, ut distinctio, temporibus minima sit vitae cum id delectus deserunt magni nihil? Quibusdam possimus obcaecati necessitatibus, provident rerum commodi.
                Eos, odio. Modi maxime atque alias molestiae mollitia, reiciendis saepe itaque tempore ratione delectus ut! Ut enim quaerat voluptate ratione explicabo nisi eaque, unde sunt, sequi animi vel dolorem omnis.
                Praesentium placeat voluptate numquam mollitia et aliquam nobis consectetur odio, fuga nostrum vitae quidem natus, excepturi cum? Saepe numquam iure officiis aperiam sequi ut blanditiis tenetur. Asperiores molestiae assumenda magni.
                Minus beatae ratione adipisci totam exercitationem unde, facere dolorum reprehenderit illum laborum hic aliquid, eius error. Provident sapiente, voluptates dolor rem cumque, repellendus accusamus repellat totam, earum unde magnam minus!is the first items  Lorem ipsum dolor, sit amet consectetur adipisicing elit. Impedit, deserunt! Dolores numquam consequatur maiores ut! Facere consectetur a recusandae totam tempora temporibus aliquam, alias suscipit? Suscipit amet delectus maiores adipisci?accordion body.</strong>
              </div>
            </div>
          </div>

          <div className="accordion-item">
            <h2 className="accordion-header">
              <button className="accordion-button collapsed" style={myStyle}
                type="button" data-bs-toggle="collapse"
                data-bs-target="#collapseTwo">
                Accordion Item #2
              </button>
            </h2>
            <div id="collapseTwo" className="accordion-collapse collapse">
              <div className="accordion-body" style={myStyle}>
                <strong>This is the Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque, illum recusandae architecto, hic dolorem, quam aliquid cum soluta minus suscipit possimus tempore? Tenetur ipsam veritatis earum nulla, reprehenderit numquam dicta?lorem*8 second items accordion body.</strong>
              </div>
            </div>
          </div>

          <div className="accordion-item">
            <h2 className="accordion-header">
              <button className="accordion-button collapsed" style={myStyle}
                type="button" data-bs-toggle="collapse"
                data-bs-target="#collapseThree">
                Accordion Item #3
              </button>
            </h2>
            <div id="collapseThree" className="accordion-collapse collapse">
              <div className="accordion-body" style={myStyle}>
                <strong>This is the third items accordion body.</strong>
              </div>
            </div>
          </div>

        </div>

        <div className="container my-3">

        </div>

      </div>
    </>
  );
}
