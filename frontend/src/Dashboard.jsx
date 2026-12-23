import React from 'react'
import { useState } from 'react'

export default function Dashboard() {
const [period,setperiod]=useState("7")

  return (
    <>
    <main>
    <header>
      <div>
        <h1>Overview</h1>
        <p>Monitor your webhook activity.</p>
      </div>
    </header>
 
    <section id="summaryCards" aria-labelledby="summaryTitle">
      <h2 id="summaryTitle">Summary</h2>
      <ul data-grid="4">
        <li><span>Total Events</span><strong>48,260</strong><small>Last 30 days</small></li>
        <li><span>Successful Deliveries</span><strong>47,391</strong><small>98.2% success rate</small></li>
        <li><span>Failed Deliveries</span><strong>869</strong><small>1.8% of all deliveries</small></li>
        <li><span>Active Endpoints</span><strong>4</strong><small>1 disabled</small></li>
      </ul>
    </section>

    <section id="dashboardLayout" aria-label="Delivery activity and health">
      <div id="dashboardMain">
      <section id="deliveryActivity" data-panel aria-labelledby="activityTitle">
        <header>
          <h2 id="activityTitle">Delivery activity</h2>
          <fieldset data-control="segmented">
            <legend>Period</legend>
            <input type="radio" id="period7" name="period" checked={period==="7"} onChange={()=>setperiod("7")}/><label for="period7">7 days</label>
            <input type="radio" id="period30" name="period" checked={period==="30"} onChange={()=>setperiod("30")}/><label for="period30">30 days</label>
          </fieldset>
        </header>
        <ul data-legend aria-label="Chart legend"><li data-series="success">Successful</li><li data-series="failed">Failed</li></ul>
       {period==="7" && (

        <figure id="chart7">
          <svg viewBox="0 0 560 220" role="img" aria-labelledby="chart7Desc"><title id="chart7Desc">Stacked bar chart of successful and failed deliveries per day for the last 7 days</title><line x1="44" y1="186.0" x2="552" y2="186.0"/><text data-axis="y" x="38" y="190.0">0</text><line x1="44" y1="98.0" x2="552" y2="98.0"/><text data-axis="y" x="38" y="102.0">1,000</text><line x1="44" y1="10.0" x2="552" y2="10.0"/><text data-axis="y" x="38" y="14.0">2,000</text><rect data-series="success" x="57.8" y="55.8" width="45.0" height="130.2" rx="2"/><rect data-series="failed" x="57.8" y="53.8" width="45.0" height="2.0" rx="2"/><text x="80.3" y="204">Dec 1</text><rect data-series="success" x="130.4" y="43.4" width="45.0" height="142.6" rx="2"/><rect data-series="failed" x="130.4" y="40.7" width="45.0" height="2.7" rx="2"/><text x="152.9" y="204">Dec 2</text><rect data-series="success" x="202.9" y="49.2" width="45.0" height="136.8" rx="2"/><rect data-series="failed" x="202.9" y="47.2" width="45.0" height="2.0" rx="2"/><text x="225.4" y="204">Dec 3</text><rect data-series="success" x="275.5" y="35.5" width="45.0" height="150.5" rx="2"/><rect data-series="failed" x="275.5" y="32.0" width="45.0" height="3.5" rx="2"/><text x="298.0" y="204">Dec 4</text><rect data-series="success" x="348.1" y="41.7" width="45.0" height="144.3" rx="2"/><rect data-series="failed" x="348.1" y="39.3" width="45.0" height="2.4" rx="2"/><text x="370.6" y="204">Dec 5</text><rect data-series="success" x="420.6" y="99.8" width="45.0" height="86.2" rx="2"/><rect data-series="failed" x="420.6" y="97.8" width="45.0" height="2.0" rx="2"/><text x="443.1" y="204">Dec 6</text><rect data-series="success" x="493.2" y="88.8" width="45.0" height="97.2" rx="2"/><rect data-series="failed" x="493.2" y="86.8" width="45.0" height="2.0" rx="2"/><text x="515.7" y="204">Dec 7</text></svg>
          <figcaption>Deliveries per day, last 7 days</figcaption>
        </figure>
       )}
       {period==="30" && (

        <figure id="chart30">
          <svg viewBox="0 0 560 220" role="img" aria-labelledby="chart30Desc"><title id="chart30Desc">Stacked bar chart of successful and failed deliveries per day for the last 30 days</title><line x1="44" y1="186.0" x2="552" y2="186.0"/><text data-axis="y" x="38" y="190.0">0</text><line x1="44" y1="98.0" x2="552" y2="98.0"/><text data-axis="y" x="38" y="102.0">1,000</text><line x1="44" y1="10.0" x2="552" y2="10.0"/><text data-axis="y" x="38" y="14.0">2,000</text><rect data-series="success" x="47.2" y="54.0" width="10.5" height="132.0" rx="2"/><rect data-series="failed" x="47.2" y="52.0" width="10.5" height="2.0" rx="2"/><text x="52.5" y="204">Nov 17</text><rect data-series="success" x="64.2" y="41.9" width="10.5" height="144.1" rx="2"/><rect data-series="failed" x="64.2" y="39.4" width="10.5" height="2.6" rx="2"/><rect data-series="success" x="81.1" y="29.9" width="10.5" height="156.1" rx="2"/><rect data-series="failed" x="81.1" y="27.9" width="10.5" height="2.0" rx="2"/><rect data-series="success" x="98.0" y="42.5" width="10.5" height="143.5" rx="2"/><rect data-series="failed" x="98.0" y="39.9" width="10.5" height="2.6" rx="2"/><rect data-series="success" x="115.0" y="30.4" width="10.5" height="155.6" rx="2"/><rect data-series="failed" x="115.0" y="28.4" width="10.5" height="2.0" rx="2"/><rect data-series="success" x="131.9" y="69.4" width="10.5" height="116.6" rx="2"/><rect data-series="failed" x="131.9" y="66.8" width="10.5" height="2.6" rx="2"/><rect data-series="success" x="148.8" y="57.3" width="10.5" height="128.7" rx="2"/><rect data-series="failed" x="148.8" y="55.3" width="10.5" height="2.0" rx="2"/><rect data-series="success" x="165.8" y="43.5" width="10.5" height="142.5" rx="2"/><rect data-series="failed" x="165.8" y="41.0" width="10.5" height="2.6" rx="2"/><text x="171.0" y="204">Nov 24</text><rect data-series="success" x="182.7" y="31.5" width="10.5" height="154.5" rx="2"/><rect data-series="failed" x="182.7" y="29.5" width="10.5" height="2.0" rx="2"/><rect data-series="success" x="199.6" y="44.1" width="10.5" height="141.9" rx="2"/><rect data-series="failed" x="199.6" y="41.5" width="10.5" height="2.6" rx="2"/><rect data-series="success" x="216.6" y="32.0" width="10.5" height="154.0" rx="2"/><rect data-series="failed" x="216.6" y="30.0" width="10.5" height="2.0" rx="2"/><rect data-series="success" x="233.5" y="44.6" width="10.5" height="141.4" rx="2"/><rect data-series="failed" x="233.5" y="42.0" width="10.5" height="2.6" rx="2"/><rect data-series="success" x="250.4" y="58.9" width="10.5" height="127.1" rx="2"/><rect data-series="failed" x="250.4" y="56.9" width="10.5" height="2.0" rx="2"/><rect data-series="success" x="267.4" y="71.5" width="10.5" height="114.5" rx="2"/><rect data-series="failed" x="267.4" y="69.0" width="10.5" height="2.6" rx="2"/><rect data-series="success" x="284.3" y="33.1" width="10.5" height="152.9" rx="2"/><rect data-series="failed" x="284.3" y="31.1" width="10.5" height="2.0" rx="2"/><text x="289.5" y="204">Dec 1</text><rect data-series="success" x="301.2" y="45.6" width="10.5" height="140.4" rx="2"/><rect data-series="failed" x="301.2" y="43.1" width="10.5" height="2.6" rx="2"/><rect data-series="success" x="318.2" y="33.6" width="10.5" height="152.4" rx="2"/><rect data-series="failed" x="318.2" y="31.6" width="10.5" height="2.0" rx="2"/><rect data-series="success" x="335.1" y="46.2" width="10.5" height="139.8" rx="2"/><rect data-series="failed" x="335.1" y="43.6" width="10.5" height="2.6" rx="2"/><rect data-series="success" x="352.0" y="34.1" width="10.5" height="151.9" rx="2"/><rect data-series="failed" x="352.0" y="32.1" width="10.5" height="2.0" rx="2"/><rect data-series="success" x="369.0" y="73.1" width="10.5" height="112.9" rx="2"/><rect data-series="failed" x="369.0" y="70.5" width="10.5" height="2.6" rx="2"/><rect data-series="success" x="385.9" y="61.0" width="10.5" height="125.0" rx="2"/><rect data-series="failed" x="385.9" y="59.0" width="10.5" height="2.0" rx="2"/><rect data-series="success" x="402.8" y="47.2" width="10.5" height="138.8" rx="2"/><rect data-series="failed" x="402.8" y="44.7" width="10.5" height="2.6" rx="2"/><text x="408.1" y="204">Dec 8</text><rect data-series="success" x="419.8" y="35.2" width="10.5" height="150.8" rx="2"/><rect data-series="failed" x="419.8" y="33.2" width="10.5" height="2.0" rx="2"/><rect data-series="success" x="436.7" y="47.8" width="10.5" height="138.2" rx="2"/><rect data-series="failed" x="436.7" y="45.2" width="10.5" height="2.6" rx="2"/><rect data-series="success" x="453.6" y="35.7" width="10.5" height="150.3" rx="2"/><rect data-series="failed" x="453.6" y="33.7" width="10.5" height="2.0" rx="2"/><rect data-series="success" x="470.6" y="48.3" width="10.5" height="137.7" rx="2"/><rect data-series="failed" x="470.6" y="45.7" width="10.5" height="2.6" rx="2"/><rect data-series="success" x="487.5" y="62.6" width="10.5" height="123.4" rx="2"/><rect data-series="failed" x="487.5" y="60.6" width="10.5" height="2.0" rx="2"/><rect data-series="success" x="504.4" y="75.2" width="10.5" height="110.8" rx="2"/><rect data-series="failed" x="504.4" y="72.7" width="10.5" height="2.6" rx="2"/><rect data-series="success" x="521.4" y="36.8" width="10.5" height="149.2" rx="2"/><rect data-series="failed" x="521.4" y="34.8" width="10.5" height="2.0" rx="2"/><text x="526.6" y="204">Dec 15</text><rect data-series="success" x="538.3" y="42.6" width="10.5" height="143.4" rx="2"/><rect data-series="failed" x="538.3" y="25.7" width="10.5" height="17.0" rx="2"/></svg>
          <figcaption>Deliveries per day, last 30 days</figcaption>
        </figure>
       )}

      </section>

        <section id="recentDeliveries" data-panel="flush" aria-labelledby="recentTitle">
          <h2 id="recentTitle">Recent deliveries</h2>
          <table>
            <caption hidden>Most recent webhook deliveries</caption>
            <thead><tr><th scope="col">Event</th><th scope="col">Endpoint</th><th scope="col">Status</th><th scope="col">HTTP</th><th scope="col">Time</th><th scope="col">Details</th></tr></thead>
            <tbody>
            <tr><td>order.created</td><td>Orders service</td><td><mark data-status="success">Success</mark></td><td>200</td><td><time datetime="2026-12-06">10:42 AM</time></td><td><a href="delivery-logs.html#deliveryOne">Inspect</a></td></tr>
            <tr><td>invoice.paid</td><td>Billing sync</td><td><mark data-status="success">Success</mark></td><td>200</td><td><time datetime="2026-12-06">10:31 AM</time></td><td><a href="delivery-logs.html#deliveryOne">Inspect</a></td></tr>
            <tr><td>user.updated</td><td>CRM webhook</td><td><mark>Processing</mark></td><td>—</td><td><time datetime="2026-12-06">10:18 AM</time></td><td><a href="delivery-logs.html#deliveryThree">Inspect</a></td></tr>
            <tr><td>refund.issued</td><td>Orders service</td><td><mark data-status="failed">Failed</mark></td><td>503</td><td><time datetime="2026-12-06">9:57 AM</time></td><td><a href="delivery-logs.html#deliveryTwo">Inspect</a></td></tr>
            <tr><td>shipment.sent</td><td>Notifications</td><td><mark data-status="pending">Pending</mark></td><td>—</td><td><time datetime="2026-12-06">9:44 AM</time></td><td><a href="delivery-logs.html#deliveryThree">Inspect</a></td></tr>
            </tbody>
          </table>
        </section>
      </div>

      <div id="dashboardSide">
        <section id="pendingSummary" data-panel aria-labelledby="pendingTitle">
          <h2 id="pendingTitle">Pending deliveries</h2>
          <p><strong>12</strong> <mark data-status="pending">Pending</mark></p>
          <p>Queued and waiting for a first attempt. The oldest has waited 2 minutes.</p>
        </section>

        <section id="endpointHealth" data-panel="flush" aria-labelledby="healthTitle">
          <h2 id="healthTitle">Endpoint health</h2>
          <table>
            <caption hidden>Endpoint success rate and last delivery</caption>
            <thead><tr><th scope="col">Endpoint</th><th scope="col">Success</th><th scope="col">Last delivery</th></tr></thead>
            <tbody>
            <tr><td>Orders service<small><mark data-status="success">Enabled</mark> </small></td><td>99.1%</td><td>10:42 AM</td></tr>
            <tr><td>Billing sync<small><mark data-status="success">Enabled</mark> </small></td><td>98.7%</td><td>10:31 AM</td></tr>
            <tr><td>CRM webhook<small><mark data-status="success">Enabled</mark> <mark data-status="failed">Needs attention</mark></small></td><td>82.4%</td><td>10:18 AM</td></tr>
            <tr><td>Notifications<small><mark data-status="success">Enabled</mark> </small></td><td>97.9%</td><td>9:44 AM</td></tr>
            <tr><td>Staging receiver<small><mark data-status="disabled">Disabled</mark> </small></td><td>—</td><td>Nov 28</td></tr>
            </tbody>
          </table>
        </section>

        <section id="quickActions" data-panel aria-labelledby="actionsTitle">
          <h2 id="actionsTitle">Quick actions</h2>
          <ul>
            <li><a href="endpoints.html#createEndpoint" role="button">Create endpoint</a></li>
            <li><a href="events.html" role="button" data-variant="secondary">View events &amp; deliveries</a></li>
            <li><a href="api-keys.html#generateKey" role="button" data-variant="secondary">Generate API key</a></li>
          </ul>
        </section>
      </div>
    </section>
  </main>
    
    </>
  )
}
