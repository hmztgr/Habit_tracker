"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createGroup = exports.leaveGroup = exports.joinGroup = exports.getGroups = exports.getConnections = exports.respondToBuddyRequest = exports.sendBuddyRequest = exports.getMatchSuggestions = void 0;
const database_1 = require("../config/database");
const errorHandler_1 = require("../middleware/errorHandler");
const getMatchSuggestions = async (req, res) => {
    try {
        // This is a placeholder for the matching algorithm
        // In a real implementation, this would use the matching preferences and algorithm from the PRD
        res.json({
            success: true,
            data: {
                suggestions: [],
                message: 'User matching feature coming soon',
            },
        });
    }
    catch (error) {
        throw error;
    }
};
exports.getMatchSuggestions = getMatchSuggestions;
const sendBuddyRequest = async (req, res) => {
    try {
        const { target_user_id, message } = req.body;
        if (!target_user_id) {
            throw (0, errorHandler_1.createError)('Target user ID is required', 400);
        }
        if (target_user_id === req.user.id) {
            throw (0, errorHandler_1.createError)('Cannot send buddy request to yourself', 400);
        }
        // Check if connection already exists
        const { data: existingConnection } = await database_1.supabase
            .from('user_connections')
            .select('id, status')
            .or(`and(requester_id.eq.${req.user.id},receiver_id.eq.${target_user_id}),and(requester_id.eq.${target_user_id},receiver_id.eq.${req.user.id})`)
            .single();
        if (existingConnection) {
            throw (0, errorHandler_1.createError)('Connection already exists or is pending', 409);
        }
        // Create buddy request
        const { data: connection, error } = await database_1.supabase
            .from('user_connections')
            .insert({
            requester_id: req.user.id,
            receiver_id: target_user_id,
            status: 'pending',
            shared_habits: [],
        })
            .select()
            .single();
        if (error) {
            throw (0, errorHandler_1.createError)('Failed to send buddy request', 500);
        }
        res.status(201).json({
            success: true,
            data: connection,
            message: 'Buddy request sent successfully',
        });
    }
    catch (error) {
        throw error;
    }
};
exports.sendBuddyRequest = sendBuddyRequest;
const respondToBuddyRequest = async (req, res) => {
    try {
        const connectionId = req.params.id;
        const { status } = req.body; // 'accepted', 'declined'
        if (!['accepted', 'declined'].includes(status)) {
            throw (0, errorHandler_1.createError)('Invalid status. Must be "accepted" or "declined"', 400);
        }
        // Verify the user is the receiver of this request
        const { data: connection, error: fetchError } = await database_1.supabase
            .from('user_connections')
            .select('*')
            .eq('id', connectionId)
            .eq('receiver_id', req.user.id)
            .eq('status', 'pending')
            .single();
        if (fetchError || !connection) {
            throw (0, errorHandler_1.createError)('Buddy request not found or already responded to', 404);
        }
        // Update connection status
        const { data: updatedConnection, error: updateError } = await database_1.supabase
            .from('user_connections')
            .update({
            status: status,
            updated_at: new Date().toISOString(),
        })
            .eq('id', connectionId)
            .select()
            .single();
        if (updateError) {
            throw (0, errorHandler_1.createError)('Failed to respond to buddy request', 500);
        }
        res.json({
            success: true,
            data: updatedConnection,
            message: `Buddy request ${status} successfully`,
        });
    }
    catch (error) {
        throw error;
    }
};
exports.respondToBuddyRequest = respondToBuddyRequest;
const getConnections = async (req, res) => {
    try {
        const { data: connections, error } = await database_1.supabase
            .from('user_connections')
            .select(`
        *,
        requester:users!requester_id(id, username, display_name, avatar_url),
        receiver:users!receiver_id(id, username, display_name, avatar_url)
      `)
            .or(`requester_id.eq.${req.user.id},receiver_id.eq.${req.user.id}`)
            .order('updated_at', { ascending: false });
        if (error) {
            throw (0, errorHandler_1.createError)('Failed to fetch connections', 500);
        }
        // Format the response to show the other user's info
        const formattedConnections = connections.map(conn => ({
            id: conn.id,
            status: conn.status,
            shared_habits: conn.shared_habits,
            created_at: conn.created_at,
            updated_at: conn.updated_at,
            buddy: conn.requester_id === req.user.id ? conn.receiver : conn.requester,
            is_requester: conn.requester_id === req.user.id,
        }));
        res.json({
            success: true,
            data: formattedConnections,
        });
    }
    catch (error) {
        throw error;
    }
};
exports.getConnections = getConnections;
const getGroups = async (req, res) => {
    try {
        // Get groups the user is a member of
        const { data: userGroups, error: userGroupsError } = await database_1.supabase
            .from('group_memberships')
            .select(`
        *,
        groups(*)
      `)
            .eq('user_id', req.user.id);
        // Get public groups the user can join
        const { data: publicGroups, error: publicGroupsError } = await database_1.supabase
            .from('groups')
            .select('*')
            .eq('privacy_level', 'public')
            .limit(10);
        if (userGroupsError || publicGroupsError) {
            throw (0, errorHandler_1.createError)('Failed to fetch groups', 500);
        }
        res.json({
            success: true,
            data: {
                user_groups: userGroups.map(ug => ug.groups),
                public_groups: publicGroups,
            },
        });
    }
    catch (error) {
        throw error;
    }
};
exports.getGroups = getGroups;
const joinGroup = async (req, res) => {
    try {
        const groupId = req.params.id;
        // Check if group exists and is public
        const { data: group, error: groupError } = await database_1.supabase
            .from('groups')
            .select('*')
            .eq('id', groupId)
            .eq('privacy_level', 'public')
            .single();
        if (groupError || !group) {
            throw (0, errorHandler_1.createError)('Group not found or is private', 404);
        }
        // Check if user is already a member
        const { data: existingMembership } = await database_1.supabase
            .from('group_memberships')
            .select('id')
            .eq('group_id', groupId)
            .eq('user_id', req.user.id)
            .single();
        if (existingMembership) {
            throw (0, errorHandler_1.createError)('Already a member of this group', 409);
        }
        // Add user to group
        const { data: membership, error: membershipError } = await database_1.supabase
            .from('group_memberships')
            .insert({
            group_id: groupId,
            user_id: req.user.id,
            role: 'member',
        })
            .select()
            .single();
        if (membershipError) {
            throw (0, errorHandler_1.createError)('Failed to join group', 500);
        }
        // Update member count
        await database_1.supabase.rpc('increment_group_member_count', {
            group_id: groupId,
        });
        res.status(201).json({
            success: true,
            data: membership,
            message: 'Successfully joined group',
        });
    }
    catch (error) {
        throw error;
    }
};
exports.joinGroup = joinGroup;
const leaveGroup = async (req, res) => {
    try {
        const groupId = req.params.id;
        // Remove user from group
        const { error } = await database_1.supabase
            .from('group_memberships')
            .delete()
            .eq('group_id', groupId)
            .eq('user_id', req.user.id);
        if (error) {
            throw (0, errorHandler_1.createError)('Failed to leave group', 500);
        }
        // Update member count
        await database_1.supabase.rpc('decrement_group_member_count', {
            group_id: groupId,
        });
        res.json({
            success: true,
            message: 'Successfully left group',
        });
    }
    catch (error) {
        throw error;
    }
};
exports.leaveGroup = leaveGroup;
const createGroup = async (req, res) => {
    try {
        const { name, description, category, privacy_level = 'public' } = req.body;
        if (!name || !category) {
            throw (0, errorHandler_1.createError)('Group name and category are required', 400);
        }
        const { data: group, error } = await database_1.supabase
            .from('groups')
            .insert({
            name,
            description,
            category,
            creator_id: req.user.id,
            is_auto_generated: false,
            member_count: 1,
            privacy_level,
        })
            .select()
            .single();
        if (error) {
            throw (0, errorHandler_1.createError)('Failed to create group', 500);
        }
        // Add creator as admin
        await database_1.supabase
            .from('group_memberships')
            .insert({
            group_id: group.id,
            user_id: req.user.id,
            role: 'admin',
        });
        res.status(201).json({
            success: true,
            data: group,
            message: 'Group created successfully',
        });
    }
    catch (error) {
        throw error;
    }
};
exports.createGroup = createGroup;
