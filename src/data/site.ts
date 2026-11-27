// All editable content lives here. Items marked TODO need your real details.
export const site = {
  name: 'Jason Evans',
  title: 'Jason Evans | NetSuite & Web Developer',
  description:
    'Jason Evans is a NetSuite developer focused on SuiteScript and business process automation, with additional experience building websites and web apps.',
  email: 'hello@jasonevans.dev', // TODO: confirm
  links: [
    { label: 'GitHub', href: 'https://github.com/GrumpyMonk26' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jason-evans-26a19a192/' },
    { label: 'dev.to', href: 'https://dev.to/evans_webdev' },
    { label: 'X / Twitter', href: 'https://twitter.com/Evans_webDev' },
  ],
};

export const work = [
  {
    role: 'NetSuite Developer',
    org: 'Your company', // TODO
    period: 'Start year to present', // TODO
    points: [
      'Write User Event Scripts that apply business rules as Sales Orders, Transfer Orders and Item Fulfillments are saved.',
      'Build Suitelets and custom portlets that give teams the views and tools NetSuite does not ship with.',
      'Support supplier workflows so purchasing and fulfilment data stays accurate from one record to the next.',
      'Keep scripts consistent by building on a shared utilities library.',
    ],
  },
  {
    role: 'Freelance Web Developer',
    org: 'Signpost Services', // TODO: confirm this is still current
    period: 'July 2020 to present',
    points: [
      'Responsive sites for small clients, built with HTML, CSS, JavaScript, React and Gatsby.',
      'Client work from first conversation to deployment on Netlify.',
    ],
  },
];

// Selected examples from Jason's NetSuite work. Replace or expand these details as needed.
export const netSuiteProjects = [
  {
    name: 'Dormant customer credit checks',
    category: 'SuiteScript automation',
    text: 'Built a Sales Order User Event script to identify customers with no order in the previous 365 days, check credit applications and automate related email notifications during order submission.',
    stack: ['SuiteScript 2.x', 'User Event', 'Saved Searches', 'N/record', 'N/search'],
  },
  {
    name: 'Customer credit limit validation',
    category: 'Order validation',
    text: 'Enhanced credit validation by comparing a customer’s existing sales exposure plus the current Sales Order against their credit limit. Used saved search results and execution logs to investigate calculation issues.',
    stack: ['SuiteScript', 'User Events', 'Saved Searches', 'Formula Fields'],
  },
  {
    name: 'Average Days to Pay calculation',
    category: 'Map/Reduce processing',
    text: 'Developed a Map/Reduce script to process customer payment information, calculate Average Days to Pay and update the corresponding customer field.',
    stack: ['SuiteScript 2.1', 'Map/Reduce', 'N/search', 'N/record'],
  },
  {
    name: 'Quote to Transfer Order automation',
    category: 'Transaction automation',
    text: 'Worked on a Client Script flow to create a Transfer Order from a Quote, populate item lines and apply warehouse and shipping configuration.',
    stack: ['SuiteScript 2.0', 'Client Script', 'N/record', 'N/currentRecord'],
  },
  {
    name: 'Commercial Invoice Automation',
    category: 'Advanced PDF and documents',
    presentation: 'featured',
    summary: 'A customised commercial invoice generated directly from a NetSuite Sales Order, with export information for international shipping.',
    challenge: 'The client required a customised commercial invoice to support international shipping and export documentation.',
    solution: 'Developed a customised NetSuite solution incorporating export-specific information, including HS codes, country of manufacture, package quantities, shipment weights and Incoterms. Added a custom Sales Order button to generate the commercial invoice directly from NetSuite.',
    value: 'Centralised export documentation within NetSuite, giving users a dedicated process for generating commercial invoices from Sales Order information.',
    stack: ['SuiteScript 2.x', 'Advanced PDF', 'FreeMarker', 'Custom Fields'],
  },
  {
    name: 'Purchase Order PDF pagination',
    category: 'Advanced PDF and documents',
    text: 'Fixed a Purchase Order template so transaction line items continue across multiple pages, improving document layout and ensuring later pages render correctly.',
    stack: ['Advanced PDF', 'FreeMarker', 'XML', 'HTML', 'CSS'],
  },
  {
    name: 'Main Project identification',
    category: 'Data management',
    text: 'Built a Map/Reduce update that identified projects by their Project ID suffix and set the custom Main Project checkbox. Used it to update 639 existing records.',
    stack: ['SuiteScript', 'Map/Reduce', 'Custom Entity Fields'],
  },
  {
    name: 'Customer ID Automation',
    category: 'SuiteScript · Data management',
    href: '/netsuite/customer-id-automation/',
    summary: 'Automated updates to customer IDs across existing NetSuite customer records.',
    challenge: 'Managing customer identification information across many records can take time and introduce inconsistencies.',
    solution: 'Developed a Map/Reduce script to process customer records in batches and update customer IDs automatically.',
    value: 'Reduced manual record maintenance and provided a more efficient way to manage customer identification information.',
    stack: ['SuiteScript 2.0', 'Map/Reduce', 'N/record', 'N/search'],
  },
  {
    name: 'Item Dimensions and Data Retrieval',
    category: 'Saved Searches · Data retrieval',
    summary: 'Retrieved dimensions and weight from existing item records for use in downstream processes.',
    challenge: 'Business processes needed efficient access to additional item information, including dimensions and weight.',
    solution: 'Developed SuiteScript functionality to load the existing customsearch_item_dimensions Saved Search, retrieve item records and extract the required information for further processing.',
    value: 'Provided a reusable way to retrieve item information programmatically for automated processes that rely on accurate item data.',
    stack: ['SuiteScript 2.x', 'N/search', 'Saved Searches', 'Item Records'],
  },
  {
    name: 'Customer Creation Error Resolution',
    category: 'Troubleshooting · Data integrity',
    summary: 'Resolved a customer approval failure caused by an incorrect country name in a custom ISO code record.',
    challenge: 'A customer creation request failed during approval and the customer record could not be created.',
    solution: "Identified an incorrectly spelled Côte d'Ivoire country name in an ISO code custom record, corrected the mapping, returned the request to Pending Approval and resubmitted it. The customer was then created successfully.",
    value: 'Restored the customer creation process and corrected the country mapping that was causing the failure.',
    stack: ['NetSuite ERP', 'Custom Records', 'Customer Workflows', 'Data Validation'],
  },
  {
    name: 'Transaction Video Information Integration',
    category: 'SuiteScript · Custom fields',
    summary: 'Made item video URLs available from transaction records by sourcing the value from the item record.',
    challenge: 'Users needed access to item-related video information on transaction records without locating it separately on item records.',
    solution: 'Connected item field custitem_e3_videlink_url with transaction column custcol_e3_video, making the video URL available directly on the transaction.',
    value: 'Improved access to supporting item information from within transaction records.',
    stack: ['SuiteScript', 'Custom Item Fields', 'Transaction Sublists', 'N/record'],
  },
  {
    name: 'NetSuite Financial Document Optimisation',
    category: 'Advanced PDF · Document customisation',
    summary: 'Improved payment information, transaction details, conditional messaging and layout across financial document templates.',
    challenge: "Standard NetSuite financial documents did not always meet the client's formatting and presentation requirements.",
    solution: 'Updated multiple Advanced PDF templates to improve payer names and addresses, Payment By sections, invoice number formatting, closed-transaction messages, currency display and document layout.',
    value: 'Improved the consistency and presentation of financial documents so payment and transaction information is clearer.',
    stack: ['Advanced PDF', 'FreeMarker', 'XML', 'HTML', 'CSS', 'NetSuite Custom Fields'],
  },
  {
    name: 'Customer Credit Validation Investigation',
    category: 'Technical investigation · Financial controls',
    presentation: 'technical',
    summary: 'Investigated differences between expected sales exposure and values returned by a credit validation Saved Search.',
    challenge: 'An existing credit validation process needed review because Saved Search results did not consistently match expected sales exposure.',
    solution: 'Recreated the Saved Search in a sandbox, investigated its calculations, enhanced it to retrieve credit limits and sales totals, then reviewed SuiteScript logs to validate how existing exposure and current Sales Order amounts were calculated.',
    value: 'Improved visibility into the validation process and helped identify discrepancies between search results and transaction calculations.',
    stack: ['SuiteScript', 'Saved Searches', 'Formula Fields', 'N/search', 'Debugging'],
  },
  {
    name: 'Saved Search Discovery and Management',
    category: 'Technical investigation · SuiteScript',
    presentation: 'technical',
    summary: 'Explored how scripts could identify existing Saved Search definitions and retrieve their configuration.',
    challenge: 'Finding out whether a Saved Search already exists can help avoid duplicate searches and unnecessary maintenance.',
    solution: 'Investigated programmatic discovery of Saved Searches, including searching existing definitions and retrieving information about configured searches.',
    value: 'Explored an approach to improving Saved Search management. This was a technical investigation, not a confirmed completed implementation.',
    note: 'Technical investigation; not a confirmed completed implementation.',
    stack: ['SuiteScript 2.x', 'N/search', 'Saved Search Records'],
  },
  {
    name: 'Employee External ID Automation',
    category: 'Technical investigation · Record automation',
    presentation: 'technical',
    summary: 'Investigated automatically setting an Employee record External ID from its Employee ID.',
    challenge: 'Employee records needed consistent External ID values, creating an opportunity to reduce manual entry.',
    solution: 'Explored a User Event script approach to populate the External ID from the Employee ID during record creation or update.',
    value: 'Designed a potential approach to reduce administration and improve consistency. This was a development investigation, not a confirmed completed implementation.',
    note: 'Development investigation; not a confirmed completed implementation.',
    stack: ['SuiteScript 2.0', 'User Event Scripts', 'N/record', 'Employee Records'],
  },
];

export const projects = [
  {
    name: 'PDL website',
    stack: 'React, Vite',
    text: 'The website for the Premier Darts League, an online darts league I run. Fixtures, results and league information in one place.',
    href: '', // TODO: live URL
  },
  {
    name: 'PDL bot',
    stack: 'Node.js, discord.js',
    text: 'A Discord bot for the same league. It gives players and admins commands for league tasks without leaving the server.',
    href: '', // TODO: repo or invite URL
  },
];

export const skills = [
  { group: 'NetSuite', items: ['SuiteScript', 'User Event Scripts', 'Suitelets', 'Custom portlets', 'Sales and Transfer Orders', 'Item Fulfillment'] },
  { group: 'Web', items: ['Astro', 'React', 'Vite', 'JavaScript', 'HTML and CSS', 'Tailwind'] },
  { group: 'Tooling', items: ['Node.js', 'discord.js', 'Git and GitHub', 'Netlify'] },
];
