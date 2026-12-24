import React, { useEffect } from 'react'
import { useState } from 'react'
import api from './api/api'

const Endpoints = () => {
    const [activeModel,setActiveModel]=useState(null)
    const [selectedEndpoint,setSelectedEndpoint]=useState(null)
    const openModel=(model,endpoint=null)=>{
        setSelectedEndpoint(endpoint)
        setActiveModel(model)
    }
    const closeModel=()=>{
        setActiveModel(null)
        setSelectedEndpoint(null)
    }
    const [endpoints,setEndpoints]=useState([])
    const [loading,setLoading]=useState(true)
    const [error,setError]=useState("")

    useEffect(()=>{
      const fetchEndpoints=async()=>{
        try {
          const response=await api.get("/endpoints")
          setEndpoints(response.data.data)
        } catch (error) {
           setError(error.response?.data?.message || "Failed to fetch endpoints");
        }finally{
          setLoading(false)
        }
      }
      fetchEndpoints()
    },[])
    const [endpointName, setEndpointName] = useState("");
const [endpointUrl, setEndpointUrl] = useState("");
const [endpointSaving, setEndpointSaving] = useState(false);

const handleCreateEndpoint=async(e)=>{
  e.preventDefault()
  try {
    setEndpointSaving(true)
    await api.post("/endpoints",{
      name:endpointName,
      url:endpointUrl
    })
    setEndpointName("")
    setEndpointUrl("")
    setActiveModel(null)
    const response=await api.get("/endpoints")
    setEndpoints(response.data.data)
  } catch (error) {
    console.error(
      err.response?.data?.message || "Failed to create endpoint"
    );
  }finally{
    setEndpointSaving(false)
  }
}
const handleEditEndpoint = async (e) => {
  e.preventDefault();

  try {
    setEndpointSaving(true);
console.log({
  id: selectedEndpoint?.id,
  name: endpointName,
  url: endpointUrl,
});
    await api.put(`/endpoints/${selectedEndpoint.id}`, {
      name: endpointName,
      url: endpointUrl,
    });

    closeModel();

    const response = await api.get("/endpoints");
    setEndpoints(response.data.data);
  } catch (err) {
    console.error(err.response?.data?.message || err.message);
  } finally {
    setEndpointSaving(false);
  }
};
const handleOpenEdit = (endpoint) => {
   console.log("Selected endpoint:", endpoint);
  setSelectedEndpoint(endpoint);
  setEndpointName(endpoint.name);
  setEndpointUrl(endpoint.url);
  setActiveModel("edit");
};
const handleToggleEndpoint = async () => {
  try {
    await api.put(`/endpoints/${selectedEndpoint.id}`, {
      enabled: !selectedEndpoint.enabled,
    });

    closeModel();

    const response = await api.get("/endpoints");
    setEndpoints(response.data.data);
  } catch (err) {
    console.error(err.response?.data?.message || err.message);
  }
};
  return (
    <>
    <main>
    <header>
      <div>
        <h1>Endpoints</h1>
        <p>Manage the destinations receiving your webhooks.</p>
      </div>
      <button type='button' onClick={()=>openModel("create")}>Create endpoint</button>
    </header>
    {/* <!-- SAMPLE DATA: every value on this page is a static placeholder, to be replaced with API data. --> */}

    <form role="search" action="endpoints.html" method="get" aria-label="Filter endpoints">
      <label for="endpointSearch"><span>Search</span><input id="endpointSearch" name="q" type="search" placeholder="Search by name or URL"/></label>
      <label for="endpointState"><span>Status</span>
        <select id="endpointState" name="state"><option value="">All</option><option>Enabled</option><option>Disabled</option></select>
      </label>
    </form>

    <section id="endpointTable" data-panel="flush" aria-label="Endpoint list">
      <table>
        <caption hidden>Configured webhook endpoints</caption>
        <thead>
          <tr>
            <th scope="col">Endpoint</th>
            <th scope="col">Destination URL</th>
            <th scope="col">Status</th>
            <th scope="col">Recent success</th>
            <th scope="col">Last delivery</th>
            <th scope="col">Actions</th>
          </tr></thead>
        <tbody>
       {loading && <p>Loading endpoints...</p>}

{error && <p role="alert">{error}</p>}

{!loading && !error && endpoints.length === 0 && (
  <p style={{textAlign:'center'}}>No endpoints found. Create your first endpoint.</p>
)}
          <tr>
            <td>Orders service<small>Created <time datetime="2026-09-14">Sep 14, 2026</time></small></td>
            <td><code>https://api.acme.io/hooks/orders</code></td>
            <td><mark data-status="success">Enabled</mark></td>
            <td>99.1%</td><td>10:42 AM</td>
            <td><a href="#editEndpoint">Edit</a>
            <a href="#disableEndpoint">Disable</a>
            <button type="button" data-variant="link">Copy URL</button>
            <a href="#deleteEndpoint" data-tone="danger">Delete</a></td>
          </tr>
          {endpoints.map((endpoint)=>(
            <tr key={endpoint.id}>
              <td>
                {endpoint.name}
              <small>Created {new Date(endpoint.created_at).toLocaleDateString()}</small>
              </td>
               <td><code>{endpoint.url}</code></td>
              <td><mark data-status={endpoint.enabled?"success":"disabled"}>{endpoint.enabled ?"Enabled":"Disabled"}</mark>
              </td>
              <td>=</td>
              <td>=</td>
              <td><a type='button' onClick={()=>handleOpenEdit(endpoint)}>Edit</a>  {}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>

    <details>
      <summary>Preview empty state</summary>
      <section id="endpointsEmpty" aria-labelledby="emptyTitle">
        <h2 id="emptyTitle">No endpoints yet</h2>
        <p>Endpoints are the URLs that receive your webhooks. Add one, then send a test event to see it arrive.</p>
        <button type='button' onClick={()=>openModel("create")}>Create endpoint</button>
      </section>
    </details>
  </main>
  {activeModel==="create" &&(

   <aside id="createEndpoint" className="endpoint-modal" role="dialog" aria-modal="true" aria-labelledby="createEndpointTitle">
    <article>
      <header>
        <div><h2 id="createEndpointTitle">Create endpoint</h2><p>Choose where Postlane should deliver your events.</p></div>
        <a onClick={closeModel} aria-label="Close create endpoint">&times;</a>
      </header>
      <form onSubmit={handleCreateEndpoint}>
        <p>Postlane sends an HTTP POST request with the event payload as JSON to this URL.</p>
        <label for="createName"><span>Endpoint name</span><input id="createName" name="name" type="text" value={endpointName} onChange={(e)=>setEndpointName(e.target.value)} placeholder="Orders service" required/></label>
        <label for="createUrl"><span>Destination URL</span>
          <input id="createUrl" name="url" type="url" placeholder="https://api.example.com/webhooks" aria-describedby="createUrlHint" value={endpointUrl} onChange={(e)=>setEndpointUrl(e.target.value)} pattern="https://.*" required/>
          <small id="createUrlHint">Must be a valid URL starting with https://</small>
        </label>
        <footer>
         <button type="button" onClick={closeModel}>Cancel</button>
          <button type="submit" disabled={endpointSaving}>{endpointSaving ?" Creating...":"Create Endpoint"}</button>
        </footer>
      </form>
    </article>
  </aside>
  )}
  {activeModel==="edit" &&(

  <aside id="editEndpoint" className="endpoint-modal" role="dialog" aria-modal="true" aria-labelledby="editEndpointTitle">
    <article>
      <header>
        <div><h2 id="editEndpointTitle">Edit endpoint</h2><p>Update the name or destination URL. The signing secret is not shown again.</p></div>
        <a onClick={closeModel} aria-label="Close edit endpoint">&times;</a>
      </header>
      <form onSubmit={handleEditEndpoint}>
        <label for="editName"><span>Endpoint name</span><input id="editName" name="name" type="text" value={endpointName}  onChange={(e)=>setEndpointName(e.target.value)} required/></label>
        <label for="editUrl"><span>Destination URL</span>
          <input id="editUrl" name="url" type="url" value={endpointUrl} onChange={(e)=>setEndpointUrl(e.target.value)} aria-describedby="editUrlHint" pattern="https://.*" required/>
          <small id="editUrlHint">Postlane sends HTTP POST requests to this URL.</small>
        </label>
        <footer>
          <a onClick={closeModel} role="button" data-variant="secondary">Cancel</a>
          <button type="submit">Save changes</button>
        </footer>
      </form>
    </article>
  </aside>
  )}
  {activeModel==="delete" &&(
  
  <aside id="deleteEndpoint" className="endpoint-modal" role="dialog" aria-modal="true" aria-labelledby="deleteEndpointTitle">
    <article>
      <header>
        <div><h2 id="deleteEndpointTitle">Delete this endpoint?</h2><p>Postlane will stop delivering events to Orders service. Past delivery history stays available.</p></div>
        <a href="#" aria-label="Close delete endpoint">&times;</a>
      </header>

      <footer>
        <a href="#" role="button" data-variant="secondary">Cancel</a>
        <a href="#" role="button" data-variant="danger">Delete endpoint</a>
      </footer>
    </article>
  </aside>
  )}
  {activeModel==="disable" &&(
  <aside id="disableEndpoint" className="endpoint-modal" role="dialog" aria-modal="true" aria-labelledby="disableEndpointTitle">
    <article>
      <header>
        <div><h2 id="disableEndpointTitle">Disable this endpoint?</h2><p>Events will no longer be delivered to Billing sync until you enable it again.</p></div>
        <a href="#" aria-label="Close disable endpoint">&times;</a>
      </header>

      <footer>
        <a href="#" role="button" data-variant="secondary">Cancel</a>
        <a href="#" role="button">Disable endpoint</a>
      </footer>
    </article>
  </aside>
  )}
  {activeModel==="enable" &&(
  <aside id="enableEndpoint" className="endpoint-modal" role="dialog" aria-modal="true" aria-labelledby="enableEndpointTitle">
    <article>
      <header>
        <div><h2 id="enableEndpointTitle">Enable this endpoint?</h2><p>Postlane will resume delivering new events to Staging receiver.</p></div>
        <a href="#" aria-label="Close enable endpoint">&times;</a>
      </header>

      <footer>
        <a href="#" role="button" data-variant="secondary">Cancel</a>
        <a href="#" role="button">Enable endpoint</a>
      </footer>
    </article>
  </aside>
  
  )}
  {activeModel==="saving" &&(
  <aside id="endpointSaving" className="endpoint-modal" role="dialog" aria-modal="true" aria-labelledby="endpointSavingTitle">
    <article>
      <header>
        <div><h2 id="endpointSavingTitle">Creating endpoint</h2><p>Postlane is registering your endpoint.</p></div>
        <a href="#" aria-label="Close status">&times;</a>
      </header>
      <p role="status">Working on it. This usually takes a few seconds.</p>
      <footer>
        <button type="button" disabled aria-busy="true">Creating endpoint</button>
        <a href="#endpointDone" role="button" data-variant="secondary">Preview success</a>
        <a href="#endpointFailed" role="button" data-variant="secondary">Preview error</a>
      </footer>
    </article>
  </aside>
  
  )}
  {activeModel==="success" &&(
  
  <aside id="endpointDone" className="endpoint-modal" role="dialog" aria-modal="true" aria-labelledby="endpointDoneTitle">
    <article>
      <header>
        <div><h2 id="endpointDoneTitle">Endpoint created</h2><p>Your endpoint is ready to receive webhooks.</p></div>
        <a href="#" aria-label="Close status">&times;</a>
      </header>
      <p role="note">Copy your signing secret now. It is shown only once and cannot be viewed again after you close this window.</p>
      <label for="endpointSecret"><span>Signing secret</span><input id="endpointSecret" type="text" value="whsec_REPLACE_WITH_GENERATED_SECRET" readonly/></label>
      <p><button type="button">Copy secret</button></p>
      <footer>
        <a href="#" role="button">Done</a>
      </footer>
    </article>
  </aside>
  )}
  {activeModel==="failed" &&(
  
  <aside id="endpointFailed" className="endpoint-modal" role="dialog" aria-modal="true" aria-labelledby="endpointFailedTitle">
    <article>
      <header>
        <div><h2 id="endpointFailedTitle">Endpoint not created</h2><p>The endpoint could not be saved.</p></div>
        <a href="#" aria-label="Close status">&times;</a>
      </header>
      <p role="alert">Postlane could not complete this request. Check the details and try again.</p>
      <footer>
        <a href="#" role="button" data-variant="secondary">Cancel</a>
        <a href="#createEndpoint" role="button">Try again</a>
      </footer>
    </article>
  </aside>
  )}
    </>
  )
}

export default Endpoints