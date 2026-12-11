import {Link} from "./link"

// A college the course carries dual enrollment credit with. The logo is optional
// so the credit still renders before the college's artwork is in public/colleges/.
export interface DualEnrollment{
    college: string,
    logo?: string,
    href?: string
}

export interface Course{
    name: string,
    grade: number,
    weighting: string,
    credits: number, 
    // Extra items appended to the "11th Grade * AP Weighting * 5 Credits" line.
    details?: string[],
    dualEnrollment?: DualEnrollment,
    image_path?: string,
    description: string,
    links?: Link[],
    teachers?: string[],
    warnings?: string[],
    infoLabels?: string[],
    tags?: string[],
    prereqs: PreReq[]
}

export interface PreReq{
    class: string,
    grade: string
}