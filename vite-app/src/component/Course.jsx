function Course({cname}) {12
    let {sub,course,trainer}=cname;
    return(
        <>
            <h1>Subject:{sub}</h1>
            <h1>Course:{course}</h1>
            <h1>trainer:{trainer}</h1>
        </>
    )
}
export default Course;