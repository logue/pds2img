"use strict";(self.rspackChunkpds2img=self.rspackChunkpds2img||[]).push([[5],{f6(s,t,e){e.N(t);var i=e.r("qd"),l=e.r("U6"),d=e.r("ak"),o=e.r("rd"),r=e.r("TN"),a=e.r("kd");let c=class extends o.W{constructor(...s){super(...s),this.isInset=!1,this.kind="on-page",this.label=""}render(){let{isInset:s,kind:t,label:e,size:i}=this,l=(0,a.H)({"cds--contained-list":!0,[`cds--contained-list--${t}`]:!0,"cds--contained-list--inset-rulers":s,[`cds--layout--size-${i}`]:!!i}),d=null!==this.querySelector('[slot="label"]');return(0,o.q)`
      <div class="${l}">
        ${e||d?(0,o.q)`
              <div class="${"cds"}--contained-list__header">
                <div class="${"cds"}--contained-list__label">
                  ${d?(0,o.q)`<slot name="label"></slot>`:e}
                </div>
                <div class="${"cds"}--contained-list__action">
                  <slot name="action"></slot>
                </div>
              </div>
            `:""}
        <ul role="list">
          <slot></slot>
        </ul>
      </div>
    `}static{this.styles=i.A}};d.A([r.M({type:Boolean,reflect:!0,attribute:"is-inset"})],c.prototype,"isInset",void 0),d.A([r.M({reflect:!0})],c.prototype,"kind",void 0),d.A([r.M({reflect:!0})],c.prototype,"label",void 0),d.A([r.M({reflect:!0})],c.prototype,"size",void 0);var n=c=d.A([l.Q("cds-contained-list")],c);e.d(t,{},{default:n})}}]);