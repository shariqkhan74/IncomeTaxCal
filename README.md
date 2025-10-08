Income Tax Calculator
Overview

Income Tax Calculator is a simple and responsive web application built with HTML, CSS, and JavaScript.
It allows users to calculate their annual income tax based on predefined tax slabs, providing a detailed breakdown of tax computed at each slab.

Features

Calculate income tax for annual income above Rs. 12,00,000

Supports multiple tax slabs with percentage rates: 15%, 20%, 25%, 30%

Detailed tax breakdown for each slab

Responsive and modern UI using CSS and Google Fonts

User-friendly input with real-time calculation results

Tech Stack

Frontend: HTML5, CSS3, JavaScript

Styling: Custom CSS with gradient backgrounds and responsive design

Fonts: Google Fonts (Inter)

Usage

Open index.html in a web browser.

Enter your annual income in the input field.

Click Calculate Tax.

View detailed tax breakdown by slab and total tax in the results section.

Folder Structure
Income-Tax-Calculator/
│
├─ index.html       # Main HTML file
├─ style.css        # Stylesheet
├─ script.js        # JavaScript logic for calculation
└─ README.md        # Project documentation

Tax Slabs Logic

The calculator applies the following slabs for taxable income above Rs. 12,00,000:

Slab Amount	Tax Rate
Up to 4,00,000	15%
Next 4,00,000	20%
Next 4,00,000	25%
Above 12,00,000	30%

Income up to Rs. 12,00,000 is tax-free.

How It Works

User enters annual income.

The JavaScript calculates taxable income by subtracting Rs. 12,00,000 exemption.

Iterates through each slab to calculate tax per slab.

Displays a detailed breakdown and total tax dynamically.

Live Preview

You can run the calculator locally by opening index.html in any modern browser.

Author

Mohd Shariq Ali Khan
Email: shariqkhan435@gmail.com
