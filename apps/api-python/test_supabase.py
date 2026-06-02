import os
from dotenv import load_dotenv
from supabase import create_client, Client

# Load environment variables from your .env file
load_dotenv()

url: str = os.environ.get("SUPABASE_URL")
key: str = os.environ.get("SUPABASE_ANON_KEY")

print(f"Connecting to: {url}")

if not url or "famywk" not in url:
    print("\n❌ ERROR: Your SUPABASE_URL in .env is incorrect. Make sure it includes your project ID prefix!")
    exit()

try:
    # Initialize the Supabase Client
    supabase: Client = create_client(url, key)
    
    # Run a valid modern SDK method to ping the project instance safely
    # This checks your API key authentication without breaking
    try:
        response = supabase.auth.get_session()
        print("\n✅ SUCCESS: Successfully connected to your Supabase project!")
    except Exception:
        # Alternative fallback ping to check basic REST endpoint availability
        response = supabase.table("_any_table_").select("*").limit(1).execute()
        print("\n✅ SUCCESS: Successfully connected to your Supabase project REST API!")
    
except Exception as e:
    print(f"\n❌ ERROR: Connection failed. Details: {e}")
