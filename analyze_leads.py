import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns
import numpy as np
import os
from datetime import datetime

def generate_sample_data(filepath="leads.csv"):
    """Generates sample data if no CSV is found."""
    print(f"Creating sample data at {filepath}...")
    np.random.seed(42)
    dates = pd.date_range(end=datetime.now(), periods=100)
    sources = np.random.choice(['Organic Search', 'Social Media', 'Referral', 'Paid Ads'], 100, p=[0.4, 0.3, 0.1, 0.2])
    companies = [f"Company {i}" for i in range(1, 101)]
    status = np.random.choice(['New', 'Contacted', 'Qualified', 'Lost', 'Converted'], 100, p=[0.2, 0.3, 0.2, 0.15, 0.15])
    
    df = pd.DataFrame({
        'Date': dates,
        'Source': sources,
        'Company': companies,
        'Status': status,
        'Lead_Score': np.random.randint(10, 100, 100)
    })
    df.to_csv(filepath, index=False)
    return df

def analyze_leads(filepath="leads.csv"):
    """Reads lead data from CSV and performs analysis to identify patterns."""
    
    if not os.path.exists(filepath):
        print(f"File {filepath} not found. Generating sample data for demonstration...")
        df = generate_sample_data(filepath)
    else:
        try:
            df = pd.read_csv(filepath)
            print(f"Loaded {len(df)} leads from {filepath}")
        except Exception as e:
            print(f"Error reading file: {e}")
            return
            
    # Basic data cleaning
    if 'Date' in df.columns:
        df['Date'] = pd.to_datetime(df['Date'])
        
    print("\n--- Lead Generation Insights ---")
    print(f"Total Leads: {len(df)}")
    
    # Analyze Lead Sources
    if 'Source' in df.columns:
        source_counts = df['Source'].value_counts()
        print("\nLeads by Source:")
        print(source_counts.to_string())
        
        plt.figure(figsize=(10, 6))
        sns.countplot(data=df, x='Source', order=source_counts.index, palette='viridis')
        plt.title('Distribution of Leads by Source')
        plt.xlabel('Lead Source')
        plt.ylabel('Number of Leads')
        plt.xticks(rotation=45)
        plt.tight_layout()
        plt.savefig('lead_source_distribution.png')
        print("-> Saved chart: lead_source_distribution.png")
        
    # Analyze Conversion Status by Source
    if 'Source' in df.columns and 'Status' in df.columns:
        conversion_rates = df[df['Status'] == 'Converted']['Source'].value_counts() / source_counts * 100
        print("\nConversion Rate by Source (%):")
        print(conversion_rates.dropna().round(2).to_string())
        
        plt.figure(figsize=(10, 6))
        sns.histplot(data=df, x='Source', hue='Status', multiple='stack', palette='Set2')
        plt.title('Lead Status by Source')
        plt.xlabel('Lead Source')
        plt.ylabel('Count')
        plt.xticks(rotation=45)
        plt.tight_layout()
        plt.savefig('lead_status_by_source.png')
        print("-> Saved chart: lead_status_by_source.png")

    # Analyze Lead Scores
    if 'Lead_Score' in df.columns:
        avg_score = df['Lead_Score'].mean()
        print(f"\nAverage Lead Score: {avg_score:.2f}")
        
    print("\nAnalysis complete. Check the generated PNG files for visual insights.")

if __name__ == "__main__":
    analyze_leads()
